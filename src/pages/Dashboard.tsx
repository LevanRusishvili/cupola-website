import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../store/authSlice";
import { RootState, AppDispatch } from "../store/store";
import { api } from "../services/api";

interface Project {
  id: number;
  name: string;
  type: string;
  status: string;
  progress: number;
}
interface Client {
  id: number;
  name: string;
  company: string;
}

export default function Dashboard() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const user = useSelector((state: RootState) => state.auth.user);
  const [projects, setProjects] = useState<Project[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [stats, setStats] = useState({
    active: 0,
    completed: 0,
    team: 8,
    clients: 0,
  });

  useEffect(() => {
    Promise.all([api.get("/projects"), api.get("/clients")])
      .then(([projectsRes, clientsRes]) => {
        const allProjects = projectsRes.data;
        setProjects(allProjects);
        setClients(clientsRes.data);

        const activeCount = allProjects.filter(
          (p: Project) => p.status === "In Progress" || p.status === "Planning",
        ).length;
        const completedCount = allProjects.filter(
          (p: Project) => p.status === "Completed",
        ).length;

        setStats({
          active: activeCount,
          completed: completedCount,
          team: 8,
          clients: clientsRes.data.length,
        });
      })
      .catch(() => {});
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  const statusColor = (s: string) =>
    s === "Completed" ? "#4caf82" : s === "In Progress" ? "#c9a84c" : "#8a8f9e";

  const STATS = [
    { label: "Active Projects", value: stats.active.toString() },
    { label: "Completed", value: stats.completed.toString() },
    { label: "Team Members", value: stats.team.toString() },
    { label: "Clients", value: stats.clients.toString() },
  ];

  const S: Record<string, React.CSSProperties> = {
    page: { minHeight: "100vh", background: "#0a1622", display: "flex" },
    sidebar: {
      width: 260,
      background: "#0f1a2e",
      borderRight: "1px solid rgba(201,168,76,0.1)",
      display: "flex",
      flexDirection: "column",
      padding: "2rem 0",
      flexShrink: 0,
    },
    logo: {
      fontFamily: "'Cormorant Garamond', serif",
      fontSize: "1.5rem",
      fontWeight: 600,
      color: "#c9a84c",
      letterSpacing: "0.15em",
      padding: "0 2rem",
      marginBottom: "0.4rem",
    },
    logoSub: {
      fontSize: "0.58rem",
      fontWeight: 500,
      letterSpacing: "0.2em",
      textTransform: "uppercase" as const,
      color: "rgba(248,244,237,0.3)",
      padding: "0 2rem",
      marginBottom: "2.5rem",
    },
    divider: {
      height: 1,
      background: "rgba(201,168,76,0.1)",
      margin: "0 2rem 2rem",
    },
    navLabel: {
      fontSize: "0.55rem",
      fontWeight: 500,
      letterSpacing: "0.25em",
      textTransform: "uppercase" as const,
      color: "rgba(248,244,237,0.3)",
      padding: "0 2rem",
      marginBottom: "0.8rem",
    },
    navItem: {
      display: "flex",
      alignItems: "center",
      gap: "0.75rem",
      padding: "0.7rem 2rem",
      fontSize: "0.78rem",
      fontWeight: 400,
      color: "rgba(248,244,237,0.6)",
      cursor: "pointer",
      transition: "all 0.2s",
      letterSpacing: "0.03em",
    },
    navItemActive: {
      color: "#c9a84c",
      background: "rgba(201,168,76,0.07)",
      borderLeft: "2px solid #c9a84c",
    },
    userBox: {
      marginTop: "auto",
      padding: "1.5rem 2rem",
      borderTop: "1px solid rgba(201,168,76,0.1)",
    },
    userEmail: {
      fontSize: "0.72rem",
      color: "rgba(248,244,237,0.5)",
      marginBottom: "0.2rem",
      letterSpacing: "0.02em",
    },
    userRole: {
      fontSize: "0.6rem",
      fontWeight: 500,
      letterSpacing: "0.15em",
      textTransform: "uppercase" as const,
      color: "#c9a84c",
      marginBottom: "1rem",
    },
    logoutBtn: {
      width: "100%",
      background: "transparent",
      border: "1px solid rgba(201,168,76,0.25)",
      color: "rgba(248,244,237,0.5)",
      padding: "0.6rem",
      fontSize: "0.65rem",
      fontWeight: 500,
      letterSpacing: "0.15em",
      textTransform: "uppercase" as const,
      cursor: "pointer",
      transition: "all 0.3s",
    },
    main: { flex: 1, padding: "3rem", overflow: "auto" },
    pageHeader: { marginBottom: "2.5rem" },
    pageTitle: {
      fontFamily: "'Cormorant Garamond', serif",
      fontSize: "2.5rem",
      fontWeight: 300,
      color: "#fff",
      marginBottom: "0.5rem",
    },
    pageSubtitle: {
      fontSize: "0.8rem",
      color: "rgba(248,244,237,0.45)",
      letterSpacing: "0.03em",
    },
    statsGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(4,1fr)",
      gap: "1.5rem",
      marginBottom: "3rem",
    },
    statCard: {
      background: "#0f1a2e",
      border: "1px solid rgba(201,168,76,0.1)",
      padding: "1.5rem",
      transition: "border-color 0.3s",
    },
    statValue: {
      fontFamily: "'Cormorant Garamond', serif",
      fontSize: "2.2rem",
      fontWeight: 300,
      color: "#c9a84c",
      lineHeight: 1,
      marginBottom: "0.5rem",
    },
    statLabel: {
      fontSize: "0.65rem",
      fontWeight: 500,
      letterSpacing: "0.15em",
      textTransform: "uppercase" as const,
      color: "rgba(248,244,237,0.4)",
    },
    section: { marginBottom: "2.5rem" },
    sectionTitle: {
      fontSize: "0.65rem",
      fontWeight: 500,
      letterSpacing: "0.2em",
      textTransform: "uppercase" as const,
      color: "rgba(248,244,237,0.4)",
      marginBottom: "1.2rem",
      display: "flex",
      alignItems: "center",
      gap: "1rem",
    },
    table: { width: "100%", borderCollapse: "collapse" as const },
    th: {
      fontSize: "0.6rem",
      fontWeight: 500,
      letterSpacing: "0.2em",
      textTransform: "uppercase" as const,
      color: "rgba(248,244,237,0.35)",
      padding: "0.8rem 1rem",
      textAlign: "left" as const,
      borderBottom: "1px solid rgba(201,168,76,0.08)",
    },
    td: {
      padding: "1rem",
      fontSize: "0.8rem",
      color: "rgba(248,244,237,0.75)",
      borderBottom: "1px solid rgba(201,168,76,0.05)",
      letterSpacing: "0.02em",
    },
    badge: (s: string): React.CSSProperties => ({
      fontSize: "0.58rem",
      fontWeight: 500,
      letterSpacing: "0.15em",
      textTransform: "uppercase",
      padding: "0.25rem 0.7rem",
      background:
        s === "Completed"
          ? "rgba(76,175,130,0.12)"
          : s === "In Progress"
            ? "rgba(201,168,76,0.12)"
            : "rgba(138,143,158,0.15)",
      color:
        s === "Completed"
          ? "#4caf82"
          : s === "In Progress"
            ? "#c9a84c"
            : "#8a8f9e",
      border: `1px solid ${
        s === "Completed"
          ? "#4caf82"
          : s === "In Progress"
            ? "#c9a84c"
            : "#8a8f9e"
      }30`,
      borderRadius: "20px",
      display: "inline-block",
    }),
    progressBar: {
      height: 3,
      background: "rgba(255,255,255,0.06)",
      borderRadius: 2,
      overflow: "hidden",
      marginTop: "0.4rem",
    },
  };

  return (
    <div style={S.page}>
      <aside style={S.sidebar}>
        <div style={S.logo}>CUPOLA.</div>
        <div style={S.logoSub}>Admin Portal</div>
        <div style={S.divider} />

        <div style={S.navLabel}>Main</div>
        {[
          { icon: "⬛", label: "Dashboard", path: "/dashboard" },
          { icon: "📁", label: "Projects", path: "/projects" },
          { icon: "👥", label: "Clients", path: "/clients" },
          { icon: "🔧", label: "Services", path: "/services" },
          { icon: "✉️", label: "Messages", path: "/messages" },
        ].map((item) => (
          <div
            key={item.label}
            style={{
              ...S.navItem,
              ...(item.label === "Dashboard" ? S.navItemActive : {}),
            }}
            onClick={() => navigate(item.path)}
          >
            <span style={{ fontSize: "0.85rem", opacity: 0.7 }}>
              {item.icon}
            </span>
            {item.label}
          </div>
        ))}

        <div style={{ ...S.navLabel, marginTop: "2rem" }}>System</div>
        {[
          { icon: "⚙️", label: "Settings", path: "/settings" },
          { icon: "👤", label: "Profile", path: "/profile" },
        ].map((item) => (
          <div
            key={item.label}
            style={S.navItem}
            onClick={() => navigate(item.path)}
          >
            <span style={{ fontSize: "0.85rem", opacity: 0.7 }}>
              {item.icon}
            </span>
            {item.label}
          </div>
        ))}

        <div style={S.userBox}>
          <div style={S.userEmail}>{user?.email}</div>
          <div style={S.userRole}>{user?.role}</div>
          <button
            style={S.logoutBtn}
            onClick={handleLogout}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor =
                "#c9a84c";
              (e.currentTarget as HTMLButtonElement).style.color = "#c9a84c";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor =
                "rgba(201,168,76,0.25)";
              (e.currentTarget as HTMLButtonElement).style.color =
                "rgba(248,244,237,0.5)";
            }}
          >
            Sign Out
          </button>
        </div>
      </aside>

      <main style={S.main}>
        <div style={S.pageHeader}>
          <h1 style={S.pageTitle}>
            Good morning,{" "}
            <em style={{ fontStyle: "italic", color: "#c9a84c" }}>
              {user?.email?.split("@")[0]}
            </em>
          </h1>
          <p style={S.pageSubtitle}>
            Here's what's happening with your projects today.
          </p>
        </div>

        <div style={S.statsGrid}>
          {STATS.map((s) => (
            <div key={s.label} style={S.statCard}>
              <div style={S.statValue}>{s.value}</div>
              <div style={S.statLabel}>{s.label}</div>
            </div>
          ))}
        </div>

        <div style={S.section}>
          <div style={S.sectionTitle}>
            Recent Projects
            <div
              style={{
                flex: 1,
                height: 1,
                background: "rgba(201,168,76,0.08)",
              }}
            />
          </div>
          <div
            style={{
              background: "#0f1a2e",
              border: "1px solid rgba(201,168,76,0.1)",
            }}
          >
            <table style={S.table}>
              <thead>
                <tr>
                  {["Project Name", "Type", "Status", "Progress"].map((h) => (
                    <th key={h} style={S.th}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {projects.slice(0, 4).map((p) => (
                  <tr key={p.id}>
                    <td
                      style={{
                        ...S.td,
                        color: "#fff",
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: "0.95rem",
                      }}
                    >
                      {p.name}
                    </td>
                    <td style={S.td}>{p.type}</td>
                    <td style={S.td}>
                      <span style={S.badge(p.status)}>{p.status}</span>
                    </td>
                    <td style={{ ...S.td, minWidth: 120 }}>
                      <div
                        style={{
                          fontSize: "0.72rem",
                          color: statusColor(p.status),
                          marginBottom: "0.3rem",
                        }}
                      >
                        {p.progress}%
                      </div>
                      <div style={S.progressBar}>
                        <div
                          style={{
                            height: "100%",
                            width: `${p.progress}%`,
                            background: statusColor(p.status),
                            transition: "width 1s ease",
                          }}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
