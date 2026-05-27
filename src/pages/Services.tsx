import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../services/api";

interface Service {
  id: number;
  name: string;
  description: string;
  price: string;
  category: string;
  isActive: boolean;
}

export default function Services() {
  const navigate = useNavigate();
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    category: "Office",
    isActive: true,
  });

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const res = await api.get("/services");
      setServices(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingService) {
        await api.put(`/services/${editingService.id}`, formData);
      } else {
        await api.post("/services", formData);
      }
      fetchServices();
      setShowModal(false);
      resetForm();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("Delete this service?")) {
      await api.delete(`/services/${id}`);
      fetchServices();
    }
  };

  const resetForm = () => {
    setEditingService(null);
    setFormData({
      name: "",
      description: "",
      price: "",
      category: "Office",
      isActive: true,
    });
  };

  const styles = {
    page: { minHeight: "100vh", background: "#0a1622", padding: "3rem" },
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "2rem",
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
    statusBadge: (isActive: boolean) => ({
      background: isActive ? "#4caf8220" : "#ff6b6b20",
      color: isActive ? "#4caf82" : "#ff6b6b",
      padding: "0.25rem 0.75rem",
      borderRadius: "20px",
      fontSize: "0.7rem",
      display: "inline-block",
    }),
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
      maxHeight: "80vh",
      overflow: "auto",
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
    textarea: {
      width: "100%",
      padding: "0.75rem",
      background: "rgba(255,255,255,0.05)",
      border: "1px solid rgba(201,168,76,0.2)",
      color: "#fff",
      marginBottom: "1rem",
      outline: "none",
      minHeight: "100px",
      fontFamily: "inherit",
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
    checkboxLabel: {
      display: "flex",
      alignItems: "center",
      gap: "0.5rem",
      marginBottom: "1rem",
      color: "rgba(248,244,237,0.7)",
      fontSize: "0.8rem",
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
          <h1 style={styles.title}>Services Management</h1>
        </div>
        <button
          style={styles.addBtn}
          onClick={() => {
            resetForm();
            setShowModal(true);
          }}
        >
          + New Service
        </button>
      </div>

      <table style={styles.table}>
        <thead>
          <tr>
            {["Name", "Category", "Price", "Status", "Actions"].map((h) => (
              <th key={h} style={styles.th}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {services.map((s) => (
            <tr key={s.id}>
              <td style={styles.td}>
                <strong>{s.name}</strong>
                <br />
                <span
                  style={{ fontSize: "0.7rem", color: "rgba(248,244,237,0.5)" }}
                >
                  {s.description.substring(0, 60)}...
                </span>
              </td>
              <td style={styles.td}>{s.category}</td>
              <td style={styles.td}>{s.price}</td>
              <td style={styles.td}>
                <span style={styles.statusBadge(s.isActive)}>
                  {s.isActive ? "Active" : "Inactive"}
                </span>
              </td>
              <td style={styles.td}>
                <button
                  style={styles.actionBtn}
                  onClick={() => {
                    setEditingService(s);
                    setFormData(s);
                    setShowModal(true);
                  }}
                >
                  ✏️
                </button>
                <button
                  style={styles.actionBtn}
                  onClick={() => handleDelete(s.id)}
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
              {editingService ? "Edit Service" : "New Service"}
            </h2>
            <form onSubmit={handleSubmit}>
              <input
                style={styles.input}
                placeholder="Service Name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
              />
              <textarea
                style={styles.textarea}
                placeholder="Description"
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                required
              />
              <input
                style={styles.input}
                placeholder="Price (e.g., 'Starting at $50,000' or 'Custom Quote')"
                value={formData.price}
                onChange={(e) =>
                  setFormData({ ...formData, price: e.target.value })
                }
                required
              />
              <select
                style={styles.select}
                value={formData.category}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value })
                }
              >
                <option>Office</option>
                <option>Laboratory</option>
                <option>Commercial</option>
                <option>Residential</option>
                <option>Industrial</option>
              </select>
              <label style={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  checked={formData.isActive}
                  onChange={(e) =>
                    setFormData({ ...formData, isActive: e.target.checked })
                  }
                />
                Active (show on website)
              </label>
              <button style={styles.saveBtn} type="submit">
                {editingService ? "Update" : "Create"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
