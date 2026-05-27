import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../services/api";

interface Client {
  id: number;
  name: string;
  company: string;
  email: string;
  phone: string;
  totalProjects: number;
  activeProjects: number;
  since: string;
}

export default function Clients() {
  const navigate = useNavigate();
  const [clients, setClients] = useState<Client[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
  });

  useEffect(() => {
    fetchClients();
  }, []);

  const fetchClients = async () => {
    try {
      const res = await api.get("/clients");
      setClients(res.data);
    } catch (err) {
      console.error("Error fetching clients:", err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post("/clients", {
        ...formData,
        totalProjects: 0,
        activeProjects: 0,
        since: new Date().toISOString().split("T")[0],
      });
      fetchClients();
      setShowModal(false);
      setFormData({ name: "", company: "", email: "", phone: "" });
    } catch (err) {
      console.error("Error adding client:", err);
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("Delete this client?")) {
      try {
        await api.delete(`/clients/${id}`);
        fetchClients();
      } catch (err) {
        console.error("Error deleting client:", err);
      }
    }
  };

  const totalClients = clients.length;
  const totalProjectsSum = clients.reduce(
    (sum, c) => sum + (c.totalProjects || 0),
    0,
  );
  const activeProjectsSum = clients.reduce(
    (sum, c) => sum + (c.activeProjects || 0),
    0,
  );

  const styles = {
    page: { minHeight: "100vh", background: "#0a1622", padding: "3rem" },
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "2rem",
      flexWrap: "wrap" as const,
      gap: "1rem",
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
    title: {
      fontFamily: "'Cormorant Garamond', serif",
      fontSize: "2rem",
      fontWeight: 300,
      color: "#fff",
    },
    addBtn: {
      background: "#c9a84c",
      color: "#0a1622",
      border: "none",
      padding: "0.75rem 1.5rem",
      cursor: "pointer",
      fontSize: "0.7rem",
      fontWeight: 600,
    },
    statsRow: {
      display: "flex",
      gap: "1.5rem",
      marginBottom: "2rem",
      flexWrap: "wrap" as const,
    },
    statCard: {
      background: "#0f1a2e",
      border: "1px solid rgba(201,168,76,0.1)",
      padding: "1rem 1.5rem",
    },
    statValue: {
      fontFamily: "'Cormorant Garamond', serif",
      fontSize: "1.8rem",
      color: "#c9a84c",
    },
    statLabel: { fontSize: "0.65rem", color: "rgba(248,244,237,0.4)" },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(380px, 1fr))",
      gap: "1.5rem",
    },
    card: {
      background: "#0f1a2e",
      border: "1px solid rgba(201,168,76,0.1)",
      padding: "1.5rem",
      position: "relative" as const,
    },
    name: {
      fontFamily: "'Cormorant Garamond', serif",
      fontSize: "1.2rem",
      color: "#fff",
      marginBottom: "0.25rem",
    },
    company: { fontSize: "0.75rem", color: "#c9a84c", marginBottom: "1rem" },
    email: {
      fontSize: "0.75rem",
      color: "rgba(248,244,237,0.6)",
      marginBottom: "0.25rem",
    },
    phone: {
      fontSize: "0.75rem",
      color: "rgba(248,244,237,0.6)",
      marginBottom: "1rem",
    },
    projectsRow: {
      display: "flex",
      gap: "1rem",
      marginTop: "0.5rem",
      paddingTop: "0.5rem",
      borderTop: "1px solid rgba(201,168,76,0.05)",
    },
    projectsItem: { fontSize: "0.7rem", color: "rgba(248,244,237,0.5)" },
    projectsValue: {
      fontSize: "1rem",
      fontWeight: 600,
      color: "#c9a84c",
      display: "block",
    },
    deleteBtn: {
      position: "absolute" as const,
      top: "1rem",
      right: "1rem",
      background: "transparent",
      border: "none",
      color: "#ff6b6b",
      cursor: "pointer",
      fontSize: "1rem",
      opacity: 0.6,
    },
    modal: {
      position: "fixed" as const,
      inset: 0,
      background: "rgba(0,0,0,0.8)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 1000,
    },
    modalContent: {
      background: "#0f1a2e",
      padding: "2rem",
      width: "450px",
      border: "1px solid rgba(201,168,76,0.2)",
    },
    input: {
      width: "100%",
      padding: "0.75rem",
      marginBottom: "1rem",
      background: "rgba(255,255,255,0.05)",
      border: "1px solid rgba(201,168,76,0.2)",
      color: "#fff",
      outline: "none",
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <div>
          <button style={styles.backBtn} onClick={() => navigate("/dashboard")}>
            ← Back
          </button>
          <h1 style={styles.title}>Clients</h1>
        </div>
        <button style={styles.addBtn} onClick={() => setShowModal(true)}>
          + Add Client
        </button>
      </div>

      <div style={styles.statsRow}>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{totalClients}</div>
          <div style={styles.statLabel}>Total Clients</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{totalProjectsSum}</div>
          <div style={styles.statLabel}>Total Projects</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{activeProjectsSum}</div>
          <div style={styles.statLabel}>Active Projects</div>
        </div>
      </div>

      <div style={styles.grid}>
        {clients.map((c) => (
          <div key={c.id} style={styles.card}>
            <button style={styles.deleteBtn} onClick={() => handleDelete(c.id)}>
              ✕
            </button>
            <div style={styles.name}>{c.name}</div>
            <div style={styles.company}>{c.company}</div>
            <div style={styles.email}>{c.email}</div>
            <div style={styles.phone}>{c.phone || "—"}</div>
            <div style={styles.projectsRow}>
              <div style={styles.projectsItem}>
                <span style={styles.projectsValue}>{c.totalProjects || 0}</span>{" "}
                Total
              </div>
              <div style={styles.projectsItem}>
                <span style={styles.projectsValue}>
                  {c.activeProjects || 0}
                </span>{" "}
                Active
              </div>
              <div style={styles.projectsItem}>
                <span style={styles.projectsValue}>
                  {c.since?.split("-")[0] || "2024"}
                </span>{" "}
                Client Since
              </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div style={styles.modal} onClick={() => setShowModal(false)}>
          <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <h2 style={{ color: "#c9a84c", marginBottom: "1.5rem" }}>
              Add New Client
            </h2>
            <form onSubmit={handleSubmit}>
              <input
                style={styles.input}
                placeholder="Full Name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
              />
              <input
                style={styles.input}
                placeholder="Company Name"
                value={formData.company}
                onChange={(e) =>
                  setFormData({ ...formData, company: e.target.value })
                }
                required
              />
              <input
                style={styles.input}
                placeholder="Email Address"
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                required
              />
              <input
                style={styles.input}
                placeholder="Phone Number"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
              />
              <button
                type="submit"
                style={{
                  width: "100%",
                  background: "#c9a84c",
                  color: "#0a1622",
                  border: "none",
                  padding: "0.75rem",
                  cursor: "pointer",
                  fontWeight: 600,
                }}
              >
                Save Client
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
