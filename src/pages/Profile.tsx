import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { RootState } from "../store/store";

export default function Profile() {
  const navigate = useNavigate();
  const user = useSelector((state: RootState) => state.auth.user);

  const styles = {
    page: { minHeight: "100vh", background: "#0a1622", padding: "3rem" },
    header: { display: "flex", alignItems: "center", marginBottom: "2rem" },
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
    card: {
      background: "#0f1a2e",
      border: "1px solid rgba(201,168,76,0.1)",
      padding: "2rem",
      maxWidth: "500px",
    },
    avatar: {
      width: "80px",
      height: "80px",
      borderRadius: "50%",
      background: "#c9a84c",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "2rem",
      color: "#0a1622",
      marginBottom: "1.5rem",
    },
    field: {
      marginBottom: "1rem",
      padding: "0.75rem",
      borderBottom: "1px solid rgba(201,168,76,0.05)",
    },
    label: {
      fontSize: "0.65rem",
      fontWeight: 500,
      letterSpacing: "0.15em",
      textTransform: "uppercase" as const,
      color: "rgba(248,244,237,0.4)",
      marginBottom: "0.25rem",
    },
    value: { fontSize: "1rem", color: "#fff" },
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <button style={styles.backBtn} onClick={() => navigate("/dashboard")}>
          ← Back
        </button>
        <h1 style={styles.title}>My Profile</h1>
      </div>

      <div style={styles.card}>
        <div style={styles.avatar}>{user?.email?.charAt(0).toUpperCase()}</div>

        <div style={styles.field}>
          <div style={styles.label}>Email Address</div>
          <div style={styles.value}>{user?.email}</div>
        </div>

        <div style={styles.field}>
          <div style={styles.label}>Role</div>
          <div style={styles.value}>{user?.role}</div>
        </div>

        <div style={styles.field}>
          <div style={styles.label}>Account Type</div>
          <div style={styles.value}>Administrator</div>
        </div>
      </div>
    </div>
  );
}
