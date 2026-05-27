import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../services/api";

interface Message {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  projectType: string;
  message: string;
  receivedAt: string;
  isRead: boolean;
}

export default function Messages() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([]);
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    const res = await api.get("/contact/messages");
    setMessages(res.data);
  };

  const markAsRead = async (id: number) => {
    await api.put(`/contact/messages/${id}/read`);
    fetchMessages();
  };

  const unreadCount = messages.filter((m) => !m.isRead).length;

  const styles = {
    page: { minHeight: "100vh", background: "#0a1622", padding: "3rem" },
    header: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: "2rem",
      flexWrap: "wrap" as const,
    },
    backBtn: {
      background: "transparent",
      border: "1px solid rgba(201,168,76,0.3)",
      color: "#c9a84c",
      padding: "0.5rem 1rem",
      cursor: "pointer",
      fontSize: "0.7rem",
    },
    title: {
      fontFamily: "'Cormorant Garamond', serif",
      fontSize: "2rem",
      fontWeight: 300,
      color: "#fff",
    },
    badge: {
      background: "#c9a84c",
      color: "#0a1622",
      padding: "0.25rem 0.75rem",
      borderRadius: "20px",
      fontSize: "0.7rem",
      fontWeight: 600,
    },
    grid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" },
    messageList: {
      background: "#0f1a2e",
      border: "1px solid rgba(201,168,76,0.1)",
      overflow: "auto",
      maxHeight: "70vh",
    },
    messageItem: {
      padding: "1rem",
      borderBottom: "1px solid rgba(201,168,76,0.05)",
      cursor: "pointer",
      transition: "background 0.2s",
    },
    messageSender: {
      fontFamily: "'Cormorant Garamond', serif",
      fontSize: "1rem",
      color: "#fff",
      marginBottom: "0.25rem",
    },
    messagePreview: { fontSize: "0.75rem", color: "rgba(248,244,237,0.5)" },
    messageDate: {
      fontSize: "0.65rem",
      color: "#c9a84c",
      marginTop: "0.25rem",
    },
    unreadDot: {
      display: "inline-block",
      width: "8px",
      height: "8px",
      background: "#c9a84c",
      borderRadius: "50%",
      marginLeft: "0.5rem",
    },
    messageDetail: {
      background: "#0f1a2e",
      border: "1px solid rgba(201,168,76,0.1)",
      padding: "1.5rem",
    },
    detailLabel: {
      fontSize: "0.6rem",
      fontWeight: 500,
      letterSpacing: "0.15em",
      textTransform: "uppercase" as const,
      color: "rgba(248,244,237,0.4)",
      marginBottom: "0.25rem",
    },
    detailValue: { fontSize: "0.9rem", color: "#fff", marginBottom: "1rem" },
    messageText: {
      fontSize: "0.85rem",
      color: "rgba(248,244,237,0.7)",
      lineHeight: 1.6,
      background: "rgba(255,255,255,0.02)",
      padding: "1rem",
      marginTop: "1rem",
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <div>
          <button style={styles.backBtn} onClick={() => navigate("/dashboard")}>
            ← Back
          </button>
          <h1 style={styles.title}>Contact Messages</h1>
        </div>
        {unreadCount > 0 && (
          <div style={styles.badge}>{unreadCount} unread</div>
        )}
      </div>

      <div style={styles.grid}>
        <div style={styles.messageList}>
          {messages.map((m) => (
            <div
              key={m.id}
              style={{
                ...styles.messageItem,
                background: m.isRead ? "transparent" : "rgba(201,168,76,0.05)",
              }}
              onClick={() => {
                setSelectedMessage(m);
                if (!m.isRead) markAsRead(m.id);
              }}
            >
              <div style={styles.messageSender}>
                {m.firstName} {m.lastName}
                {!m.isRead && <span style={styles.unreadDot} />}
              </div>
              <div style={styles.messagePreview}>
                {m.message.substring(0, 60)}...
              </div>
              <div style={styles.messageDate}>
                {new Date(m.receivedAt).toLocaleDateString()}
              </div>
            </div>
          ))}
        </div>

        <div style={styles.messageDetail}>
          {selectedMessage ? (
            <>
              <div style={styles.detailLabel}>From</div>
              <div style={styles.detailValue}>
                {selectedMessage.firstName} {selectedMessage.lastName}
              </div>

              <div style={styles.detailLabel}>Email</div>
              <div style={styles.detailValue}>{selectedMessage.email}</div>

              <div style={styles.detailLabel}>Project Type</div>
              <div style={styles.detailValue}>
                {selectedMessage.projectType}
              </div>

              <div style={styles.detailLabel}>Received</div>
              <div style={styles.detailValue}>
                {new Date(selectedMessage.receivedAt).toLocaleString()}
              </div>

              <div style={styles.detailLabel}>Message</div>
              <div style={styles.messageText}>{selectedMessage.message}</div>
            </>
          ) : (
            <div
              style={{
                color: "rgba(248,244,237,0.4)",
                textAlign: "center",
                padding: "3rem",
              }}
            >
              Select a message to read
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
