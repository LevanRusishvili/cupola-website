import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../services/api";

interface Project {
  id: number;
  name: string;
  type: string;
  status: string;
  progress: number;
}

export default function Projects() {
  const navigate = useNavigate();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    type: "Office",
    status: "Planning",
    progress: 0,
  });

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const res = await api.get("/projects");
      setProjects(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingProject) {
        await api.put(`/projects/${editingProject.id}`, formData);
      } else {
        await api.post("/projects", formData);
      }
      fetchProjects();
      setShowModal(false);
      resetForm();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("Delete this project?")) {
      await api.delete(`/projects/${id}`);
      fetchProjects();
    }
  };

  const resetForm = () => {
    setEditingProject(null);
    setFormData({ name: "", type: "Office", status: "Planning", progress: 0 });
  };

  const statusColor = (s: string) => ({
    background:
      s === "Completed"
        ? "#4caf8220"
        : s === "In Progress"
          ? "#c9a84c20"
          : "#8a8f9e20",
    color:
      s === "Completed"
        ? "#4caf82"
        : s === "In Progress"
          ? "#c9a84c"
          : "#8a8f9e",
    padding: "0.25rem 0.75rem",
    borderRadius: "20px",
    fontSize: "0.7rem",
    fontWeight: 500,
    display: "inline-block",
  });

  const styles = {
    page: { minHeight: "100vh", background: "#0a1622", padding: "3rem" },
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "2rem",
    },
    title: {
      fontFamily: "'Cormorant Garamond', serif",
      fontSize: "2rem",
      fontWeight: 300,
      color: "#fff",
    },
    backBtn: {
      background: "transparent",
      border: "1px solid rgba(201,168,76,0.3)",
      color: "#c9a84c",
      padding: "0.5rem 1rem",
      cursor: "pointer",
      marginRight: "1rem",
      fontSize: "0.7rem",
    },
    addBtn: {
      background: "#c9a84c",
      color: "#0a1622",
      border: "none",
      padding: "0.75rem 1.5rem",
      cursor: "pointer",
      fontSize: "0.7rem",
      fontWeight: 600,
      letterSpacing: "0.1em",
    },
    table: {
      width: "100%",
      borderCollapse: "collapse" as const,
      background: "#0f1a2e",
      border: "1px solid rgba(201,168,76,0.1)",
    },
    th: {
      textAlign: "left" as const,
      padding: "1rem",
      color: "rgba(248,244,237,0.5)",
      fontSize: "0.7rem",
      fontWeight: 500,
      borderBottom: "1px solid rgba(201,168,76,0.1)",
    },
    td: {
      padding: "1rem",
      color: "rgba(248,244,237,0.8)",
      fontSize: "0.8rem",
      borderBottom: "1px solid rgba(201,168,76,0.05)",
    },
    actionBtn: {
      background: "transparent",
      border: "none",
      cursor: "pointer",
      marginRight: "0.5rem",
      fontSize: "1rem",
    },
    modal: {
      position: "fixed" as const,
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: "rgba(0,0,0,0.8)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 1000,
    },
    modalContent: {
      background: "#0f1a2e",
      padding: "2rem",
      width: "500px",
      border: "1px solid rgba(201,168,76,0.2)",
    },
    input: {
      width: "100%",
      padding: "0.75rem",
      background: "rgba(255,255,255,0.05)",
      border: "1px solid rgba(201,168,76,0.2)",
      color: "#fff",
      marginBottom: "1rem",
      outline: "none",
    },
    select: {
      width: "100%",
      padding: "0.75rem",
      background: "rgba(255,255,255,0.05)",
      border: "1px solid rgba(201,168,76,0.2)",
      color: "#fff",
      marginBottom: "1rem",
      outline: "none",
    },
    saveBtn: {
      background: "#c9a84c",
      color: "#0a1622",
      border: "none",
      padding: "0.75rem",
      cursor: "pointer",
      width: "100%",
      fontWeight: 600,
    },
  };

  if (loading) return <div style={styles.page}>Loading...</div>;

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <div>
          <button style={styles.backBtn} onClick={() => navigate("/dashboard")}>
            ← Back
          </button>
          <h1 style={styles.title}>Projects</h1>
        </div>
        <button
          style={styles.addBtn}
          onClick={() => {
            resetForm();
            setShowModal(true);
          }}
        >
          + New Project
        </button>
      </div>

      <table style={styles.table}>
        <thead>
          <tr>
            {["Name", "Type", "Status", "Progress", "Actions"].map((h) => (
              <th key={h} style={styles.th}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {projects.map((p) => (
            <tr key={p.id}>
              <td style={styles.td}>{p.name}</td>
              <td style={styles.td}>{p.type}</td>
              <td style={styles.td}>
                <span style={statusColor(p.status)}>{p.status}</span>
              </td>
              <td style={styles.td}>
                {p.progress}%
                <div
                  style={{
                    height: 3,
                    background: "rgba(255,255,255,0.1)",
                    marginTop: "0.3rem",
                  }}
                >
                  <div
                    style={{
                      width: `${p.progress}%`,
                      height: 3,
                      background: "#c9a84c",
                    }}
                  />
                </div>
              </td>
              <td style={styles.td}>
                <button
                  style={styles.actionBtn}
                  onClick={() => {
                    setEditingProject(p);
                    setFormData(p);
                    setShowModal(true);
                  }}
                >
                  ✏️
                </button>
                <button
                  style={styles.actionBtn}
                  onClick={() => handleDelete(p.id)}
                >
                  🗑️
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showModal && (
        <div style={styles.modal} onClick={() => setShowModal(false)}>
          <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <h2 style={{ color: "#c9a84c", marginBottom: "1.5rem" }}>
              {editingProject ? "Edit Project" : "New Project"}
            </h2>
            <form onSubmit={handleSubmit}>
              <input
                style={styles.input}
                placeholder="Project Name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
              />
              <select
                style={styles.select}
                value={formData.type}
                onChange={(e) =>
                  setFormData({ ...formData, type: e.target.value })
                }
              >
                <option>Office</option>
                <option>Laboratory</option>
                <option>Commercial</option>
                <option>Residential</option>
              </select>
              <select
                style={styles.select}
                value={formData.status}
                onChange={(e) =>
                  setFormData({ ...formData, status: e.target.value })
                }
              >
                <option>Planning</option>
                <option>In Progress</option>
                <option>Completed</option>
              </select>
              <input
                style={styles.input}
                type="number"
                placeholder="Progress (0-100)"
                value={formData.progress}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    progress: parseInt(e.target.value),
                  })
                }
              />
              <button style={styles.saveBtn} type="submit">
                {editingProject ? "Update" : "Create"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
