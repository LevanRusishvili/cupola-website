import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Settings() {
  const navigate = useNavigate();
  const [settings, setSettings] = useState({
    notifications: true,
    emailAlerts: true,
    darkMode: true,
    language: "English",
  });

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
      maxWidth: "600px",
    },
    section: { marginBottom: "2rem" },
    sectionTitle: {
      fontSize: "0.7rem",
      fontWeight: 600,
      letterSpacing: "0.15em",
      textTransform: "uppercase" as const,
      color: "#c9a84c",
      marginBottom: "1rem",
    },
    row: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "0.75rem 0",
      borderBottom: "1px solid rgba(201,168,76,0.05)",
    },
    label: { fontSize: "0.85rem", color: "rgba(248,244,237,0.7)" },
    toggle: {
      width: "40px",
      height: "20px",
      background: settings.notifications ? "#c9a84c" : "rgba(255,255,255,0.1)",
      borderRadius: "10px",
      cursor: "pointer",
      position: "relative" as const,
    },
    toggleKnob: {
      width: "16px",
      height: "16px",
      background: "#fff",
      borderRadius: "50%",
      position: "absolute" as const,
      top: "2px",
      left: settings.notifications ? "22px" : "2px",
      transition: "left 0.2s",
    },
    select: {
      background: "rgba(255,255,255,0.05)",
      border: "1px solid rgba(201,168,76,0.2)",
      color: "#fff",
      padding: "0.5rem",
      borderRadius: "4px",
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <button style={styles.backBtn} onClick={() => navigate("/dashboard")}>
          ← Back
        </button>
        <h1 style={styles.title}>Settings</h1>
      </div>

      <div style={styles.card}>
        <div style={styles.section}>
          <div style={styles.sectionTitle}>Notifications</div>
          <div style={styles.row}>
            <span style={styles.label}>Push Notifications</span>
            <div
              style={styles.toggle}
              onClick={() =>
                setSettings({
                  ...settings,
                  notifications: !settings.notifications,
                })
              }
            >
              <div style={styles.toggleKnob} />
            </div>
          </div>
          <div style={styles.row}>
            <span style={styles.label}>Email Alerts</span>
            <div
              style={{
                ...styles.toggle,
                background: settings.emailAlerts
                  ? "#c9a84c"
                  : "rgba(255,255,255,0.1)",
              }}
              onClick={() =>
                setSettings({ ...settings, emailAlerts: !settings.emailAlerts })
              }
            >
              <div
                style={{
                  ...styles.toggleKnob,
                  left: settings.emailAlerts ? "22px" : "2px",
                }}
              />
            </div>
          </div>
        </div>

        <div style={styles.section}>
          <div style={styles.sectionTitle}>Preferences</div>
          <div style={styles.row}>
            <span style={styles.label}>Language</span>
            <select
              style={styles.select}
              value={settings.language}
              onChange={(e) =>
                setSettings({ ...settings, language: e.target.value })
              }
            >
              <option>English</option>
              <option>Georgian</option>
              <option>Russian</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
