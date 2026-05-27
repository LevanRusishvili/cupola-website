import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { api } from "../services/api";

const S: Record<string, React.CSSProperties> = {
  hero: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    padding: "0 5vw",
    position: "relative",
    overflow: "hidden",
  },
  heroBg: {
    position: "absolute",
    inset: 0,
    background: "linear-gradient(to bottom, #0b1628 0%, #112240 100%)",
  },
  heroGrid: {
    position: "absolute",
    inset: 0,
    backgroundImage:
      "linear-gradient(rgba(201,168,76,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.04) 1px, transparent 1px)",
    backgroundSize: "60px 60px",
    maskImage:
      "radial-gradient(ellipse 80% 80% at 50% 50%, black 20%, transparent 80%)",
  },
  heroContent: { position: "relative", zIndex: 2, maxWidth: 820 },
  eyebrow: {
    display: "flex",
    alignItems: "center",
    gap: "1rem",
    marginBottom: "2rem",
  },
  eyebrowLine: { width: 40, height: 1, background: "var(--gold)" },
  eyebrowText: {
    fontSize: "0.65rem",
    fontWeight: 500,
    letterSpacing: "0.25em",
    textTransform: "uppercase" as const,
    color: "var(--gold)",
  },
  heroTitle: {
    fontFamily: "var(--font-display)",
    fontSize: "clamp(3.5rem,7vw,6.5rem)",
    fontWeight: 300,
    lineHeight: 1.0,
    marginBottom: "1.5rem",
    color: "var(--white)",
  },
  heroSub: {
    fontSize: "0.85rem",
    fontWeight: 300,
    lineHeight: 1.9,
    color: "rgba(248,244,237,0.6)",
    maxWidth: 480,
    marginBottom: "3rem",
    letterSpacing: "0.03em",
  },
  heroButtons: { display: "flex", gap: "1.5rem", alignItems: "center" },
  btnPrimary: {
    background: "var(--gold)",
    color: "var(--navy)",
    padding: "1rem 2.5rem",
    border: "none",
    cursor: "pointer",
    fontSize: "0.7rem",
    fontWeight: 600,
    letterSpacing: "0.2em",
    textTransform: "uppercase" as const,
    transition: "all 0.3s",
    display: "inline-block",
  },
  btnGhost: {
    color: "rgba(248,244,237,0.7)",
    fontSize: "0.7rem",
    fontWeight: 400,
    letterSpacing: "0.12em",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    background: "none",
    border: "none",
  },
  heroStats: {
    position: "absolute",
    bottom: "4rem",
    right: "5vw",
    display: "flex",
    gap: "3rem",
    zIndex: 2,
  },
  stat: { textAlign: "right" as const },
  statNum: {
    fontFamily: "var(--font-display)",
    fontSize: "2.5rem",
    fontWeight: 300,
    color: "var(--gold)",
    lineHeight: 1,
  },
  statLabel: {
    fontSize: "0.6rem",
    fontWeight: 500,
    letterSpacing: "0.2em",
    textTransform: "uppercase" as const,
    color: "rgba(248,244,237,0.45)",
    marginTop: "0.3rem",
  },
  scrollInd: {
    position: "absolute",
    bottom: "2.5rem",
    left: "5vw",
    display: "flex",
    alignItems: "center",
    gap: "0.8rem",
    zIndex: 2,
  },
  scrollLine: {
    width: 1,
    height: 50,
    background: "linear-gradient(to bottom, transparent, var(--gold))",
    animation: "scrollLine 2s ease-in-out infinite",
  },
  scrollText: {
    fontSize: "0.6rem",
    letterSpacing: "0.2em",
    textTransform: "uppercase" as const,
    color: "var(--gold)",
    opacity: 0.6,
    writingMode: "vertical-rl" as const,
  },
  section: { padding: "7rem 5vw" },
  sectionEyebrow: {
    display: "flex",
    alignItems: "center",
    gap: "1rem",
    marginBottom: "1.2rem",
  },
  sectionEyebrowLine: { width: 30, height: 1, background: "var(--gold)" },
  sectionEyebrowText: {
    fontSize: "0.6rem",
    fontWeight: 500,
    letterSpacing: "0.25em",
    textTransform: "uppercase" as const,
    color: "var(--gold)",
  },
  sectionTitle: {
    fontFamily: "var(--font-display)",
    fontSize: "clamp(2.2rem,4vw,3.5rem)",
    fontWeight: 300,
    lineHeight: 1.1,
    color: "var(--white)",
    marginBottom: "1.5rem",
  },
  aboutGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "6rem",
    alignItems: "center",
    marginTop: "4rem",
  },
  aboutP: {
    fontSize: "0.85rem",
    lineHeight: 1.95,
    color: "rgba(248,244,237,0.65)",
    marginBottom: "1.5rem",
    letterSpacing: "0.02em",
  },
  featureList: {
    marginTop: "2.5rem",
    display: "flex",
    flexDirection: "column" as const,
    gap: "1.2rem",
  },
  feature: {
    display: "flex",
    alignItems: "flex-start",
    gap: "1rem",
    paddingBottom: "1.2rem",
    borderBottom: "1px solid rgba(201,168,76,0.1)",
  },
  featureDot: {
    width: 6,
    height: 6,
    borderRadius: "50%",
    background: "var(--gold)",
    flexShrink: 0,
    marginTop: "0.45rem",
  },
  featureText: {
    fontSize: "0.8rem",
    color: "rgba(248,244,237,0.7)",
    letterSpacing: "0.03em",
    lineHeight: 1.7,
  },
  featureStrong: {
    color: "var(--white)",
    fontWeight: 500,
    display: "block",
    marginBottom: "0.2rem",
    fontSize: "0.82rem",
  },
  imgPlaceholder: {
    width: "100%",
    aspectRatio: "3/4",
    background: "var(--navy-light)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative" as const,
    overflow: "hidden",
    borderRadius: "2px",
  },
  imgLabel: {
    fontFamily: "var(--font-display)",
    fontSize: "1rem",
    color: "rgba(201,168,76,0.25)",
    letterSpacing: "0.1em",
    fontStyle: "italic",
  },
  imgAccent: {
    position: "absolute" as const,
    bottom: "-1.5rem",
    left: "-1.5rem",
    width: 120,
    height: 120,
    border: "1px solid rgba(201,168,76,0.25)",
    background: "var(--navy-mid)",
    display: "flex",
    flexDirection: "column" as const,
    alignItems: "center",
    justifyContent: "center",
    gap: "0.3rem",
    zIndex: 2,
  },
  accentNum: {
    fontFamily: "var(--font-display)",
    fontSize: "2.2rem",
    fontWeight: 300,
    color: "var(--gold)",
    lineHeight: 1,
  },
  accentLabel: {
    fontSize: "0.55rem",
    fontWeight: 500,
    letterSpacing: "0.2em",
    textTransform: "uppercase" as const,
    color: "rgba(248,244,237,0.5)",
    textAlign: "center" as const,
    lineHeight: 1.4,
  },
  servicesIntro: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "4rem",
    alignItems: "end",
    marginBottom: "4rem",
  },
  servicesDesc: {
    fontSize: "0.85rem",
    lineHeight: 1.9,
    color: "rgba(248,244,237,0.6)",
    letterSpacing: "0.02em",
  },
  servicesGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3,1fr)",
    gap: "1.5px",
    background: "rgba(201,168,76,0.08)",
  },
  serviceCard: {
    background: "var(--navy)",
    padding: "2.5rem 2rem",
    position: "relative" as const,
    overflow: "hidden",
    cursor: "default",
    transition: "background 0.4s",
  },
  serviceNum: {
    fontFamily: "var(--font-display)",
    fontSize: "3rem",
    fontWeight: 300,
    color: "rgba(201,168,76,0.1)",
    lineHeight: 1,
    marginBottom: "1.5rem",
  },
  serviceTitle: {
    fontFamily: "var(--font-display)",
    fontSize: "1.3rem",
    fontWeight: 400,
    color: "var(--white)",
    marginBottom: "0.8rem",
  },
  serviceDesc: {
    fontSize: "0.75rem",
    lineHeight: 1.85,
    color: "rgba(248,244,237,0.5)",
    letterSpacing: "0.02em",
  },
  projectsHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginBottom: "3.5rem",
  },
  projectsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3,1fr)",
    gap: "1.5px",
    background: "rgba(201,168,76,0.08)",
  },
  projectsGrid2: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr",
    gap: "1.5px",
    background: "rgba(201,168,76,0.08)",
    marginTop: "1.5px",
  },
  projectCard: {
    position: "relative" as const,
    overflow: "hidden",
    aspectRatio: "4/3",
    cursor: "pointer",
    backgroundSize: "cover",
    backgroundPosition: "center",
    transition: "transform 0.5s ease",
  },
  projectCardWide: {
    position: "relative" as const,
    overflow: "hidden",
    aspectRatio: "16/7",
    cursor: "pointer",
    backgroundSize: "cover",
    backgroundPosition: "center",
    transition: "transform 0.5s ease",
  },
  projectLabel: {
    position: "absolute" as const,
    bottom: "1.2rem",
    left: "1.5rem",
    zIndex: 2,
  },
  projectLabelTag: {
    fontSize: "0.58rem",
    fontWeight: 500,
    letterSpacing: "0.2em",
    textTransform: "uppercase" as const,
    color: "var(--gold)",
    opacity: 0.85,
    display: "block",
    marginBottom: "0.3rem",
  },
  projectLabelName: {
    fontFamily: "var(--font-display)",
    fontSize: "1.15rem",
    color: "rgba(248,244,237,0.85)",
  },
  teamGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(4,1fr)",
    gap: "2rem",
    marginTop: "3.5rem",
  },
  teamPhoto: {
    width: "100%",
    aspectRatio: "3/4",
    background: "var(--navy-light)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "1.2rem",
    overflow: "hidden",
    borderRadius: "4px",
  },
  teamPhotoImg: {
    width: "100%",
    height: "100%",
    objectFit: "cover" as const,
  },
  teamName: {
    fontFamily: "var(--font-display)",
    fontSize: "1.15rem",
    fontWeight: 400,
    color: "var(--white)",
    marginBottom: "0.3rem",
  },
  teamRole: {
    fontSize: "0.65rem",
    fontWeight: 500,
    letterSpacing: "0.18em",
    textTransform: "uppercase" as const,
    color: "var(--gold)",
    opacity: 0.8,
    marginBottom: "0.8rem",
  },
  teamBio: {
    fontSize: "0.75rem",
    lineHeight: 1.75,
    color: "rgba(248,244,237,0.5)",
  },
  contactGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "6rem",
    alignItems: "start",
    marginTop: "3rem",
  },
  contactInfo: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "2rem",
  },
  contactItemLabel: {
    fontSize: "0.6rem",
    fontWeight: 500,
    letterSpacing: "0.25em",
    textTransform: "uppercase" as const,
    color: "var(--gold)",
    opacity: 0.8,
    marginBottom: "0.3rem",
  },
  contactItemValue: {
    fontFamily: "var(--font-display)",
    fontSize: "1.15rem",
    color: "var(--white)",
  },
  formLabel: {
    fontSize: "0.6rem",
    fontWeight: 500,
    letterSpacing: "0.2em",
    textTransform: "uppercase" as const,
    color: "rgba(248,244,237,0.5)",
    marginBottom: "0.5rem",
    display: "block",
  },
  formInput: {
    width: "100%",
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(201,168,76,0.2)",
    color: "var(--white)",
    padding: "0.9rem 1rem",
    fontSize: "0.8rem",
    outline: "none",
    transition: "border-color 0.3s",
  },
  formRow: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" },
  submitBtn: {
    width: "100%",
    background: "var(--gold)",
    color: "var(--navy)",
    padding: "1rem",
    border: "none",
    cursor: "pointer",
    fontSize: "0.7rem",
    fontWeight: 600,
    letterSpacing: "0.2em",
    textTransform: "uppercase" as const,
    transition: "background 0.3s",
  },
  footer: {
    background: "var(--navy)",
    borderTop: "1px solid rgba(201,168,76,0.1)",
    padding: "2.5rem 5vw",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap" as const,
    gap: "1rem",
  },
  footerLogo: {
    fontFamily: "var(--font-display)",
    fontSize: "1.3rem",
    fontWeight: 600,
    color: "var(--gold)",
    letterSpacing: "0.15em",
  },
  footerCopy: {
    fontSize: "0.65rem",
    color: "rgba(248,244,237,0.3)",
    letterSpacing: "0.1em",
  },
  modalOverlay: {
    position: "fixed" as const,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(0,0,0,0.95)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
    backdropFilter: "blur(5px)",
  },
  modalContent: {
    maxWidth: "900px",
    width: "90%",
    background: "#0f1a2e",
    border: "1px solid rgba(201,168,76,0.2)",
    borderRadius: "8px",
    overflow: "hidden",
    position: "relative" as const,
  },
  modalImage: {
    width: "100%",
    height: "450px",
    objectFit: "cover" as const,
  },
  modalBody: {
    padding: "2rem",
  },
  modalTag: {
    fontSize: "0.6rem",
    fontWeight: 500,
    letterSpacing: "0.2em",
    textTransform: "uppercase" as const,
    color: "var(--gold)",
    marginBottom: "0.5rem",
  },
  modalTitle: {
    fontFamily: "var(--font-display)",
    fontSize: "2rem",
    fontWeight: 300,
    color: "var(--white)",
    marginBottom: "0.5rem",
  },
  modalDetail: {
    fontSize: "0.8rem",
    color: "rgba(248,244,237,0.6)",
    marginBottom: "1.5rem",
    letterSpacing: "0.03em",
  },
  modalDescription: {
    fontSize: "0.85rem",
    lineHeight: 1.8,
    color: "rgba(248,244,237,0.7)",
    marginBottom: "1.5rem",
  },
  modalClose: {
    position: "absolute" as const,
    top: "1rem",
    right: "1rem",
    background: "rgba(0,0,0,0.5)",
    border: "none",
    color: "var(--white)",
    fontSize: "1.8rem",
    cursor: "pointer",
    width: "44px",
    height: "44px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "background 0.3s",
    zIndex: 10,
  },
};

const SERVICES = [
  {
    num: "01",
    title: "Office Renovation",
    desc: "Complete office transformations aligning physical environments with company culture and operational efficiency.",
  },
  {
    num: "02",
    title: "Laboratory Fit-Out",
    desc: "Precision-engineered laboratory environments meeting the strictest compliance standards — clean rooms, research labs, medical facilities.",
  },
  {
    num: "03",
    title: "Space Design",
    desc: "Architectural and interior design for commercial and institutional spaces, balancing aesthetic distinction with functional requirements.",
  },
  {
    num: "04",
    title: "MEP Systems",
    desc: "Mechanical, electrical, and plumbing system design and installation. Integrated infrastructure for demanding professional environments.",
  },
  {
    num: "05",
    title: "Project Management",
    desc: "Full-scope project management ensuring on-time, on-budget delivery with zero compromise on quality or safety.",
  },
  {
    num: "06",
    title: "Turnkey Solutions",
    desc: "Complete turnkey delivery from brief to handover. One point of contact, total accountability, exceptional outcomes.",
  },
];

// HIGH QUALITY PROFESSIONAL PROJECT PHOTOS
// HIGH QUALITY PROFESSIONAL PROJECT PHOTOS - NEW
// HIGH QUALITY PROFESSIONAL PROJECT PHOTOS - UPDATED
const PROJECTS = [
  {
    tag: "Office",
    name: "GWP Headquarters",
    detail: "Full renovation · 2,400 m²",
    description:
      "Complete transformation of corporate headquarters featuring open-plan workspaces, executive offices, and collaborative zones. Modern finishes with sustainable materials and smart building integration.",
    image:
      "https://images.pexels.com/photos/157811/pexels-photo-157811.jpeg?w=800",
  },
  {
    tag: "Laboratory",
    name: "GWP Research Lab",
    detail: "Precision fit-out · Clean room grade",
    description:
      "State-of-the-art research laboratory with ISO 7 clean room certification...",
    image:
      "https://images.pexels.com/photos/35261568/pexels-photo-35261568.jpeg?w=800",
  },
  {
    tag: "Office",
    name: "GWP office interior",
    detail: "Interior design · 650 m²",
    description:
      "Luxury executive level with private offices, conference rooms...",
    image:
      "https://images.pexels.com/photos/17552149/pexels-photo-17552149.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
];

const PROJECTS2 = [
  {
    tag: "Commercial",
    name: "Commercial Renovation",
    detail: "Full renovation · 1,800 m²",
    description:
      "Complete commercial space renovation including retail areas, customer zones, and back-of-house facilities. Modern storefront design with energy-efficient systems.",
    image:
      "https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?w=800",
  },
  {
    tag: "Facility",
    name: "Technical Facility",
    detail: "MEP integration · Full fit-out",
    description: "Technical facility with complete MEP systems integration...",
    image:
      "https://images.pexels.com/photos/34271766/pexels-photo-34271766.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
];

// PROFESSIONAL TEAM PHOTOS
const TEAM = [
  {
    name: "Giorgi Beridze",
    role: "Founder & Director",
    bio: "15 years leading complex renovation projects across commercial and institutional sectors.",
    photo:
      "https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?w=400",
  },
  {
    name: "Nino Kvaratskhelia",
    role: "Head of Design",
    bio: "Award-winning interior architect specializing in high-performance workplace environments.",
    photo:
      "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?w=400",
  },
  {
    name: "Luka Tsintsadze",
    role: "Technical Director",
    bio: "MEP systems expert with deep background in laboratory and cleanroom construction.",
    photo:
      "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?w=400",
  },
  {
    name: "Ana Javakhishvili",
    role: "Project Manager",
    bio: "Delivering projects on time and on budget — with meticulous coordination at every stage.",
    photo:
      "https://images.pexels.com/photos/2380794/pexels-photo-2380794.jpeg?w=400",
  },
];

const ABOUT_IMAGE =
  "https://images.pexels.com/photos/157811/pexels-photo-157811.jpeg?w=800";

export default function Home() {
  const sectionsRef = useRef<HTMLDivElement>(null);
  const [contactForm, setContactForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    projectType: "",
    message: "",
  });
  const [contactStatus, setContactStatus] = useState<{
    show: boolean;
    type: "success" | "error";
    message: string;
  }>({
    show: false,
    type: "success",
    message: "",
  });
  const [selectedProject, setSelectedProject] = useState<{
    tag: string;
    name: string;
    detail: string;
    description: string;
    image: string;
  } | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        }),
      { threshold: 0.1 },
    );
    document.querySelectorAll(".fade-up").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post("/contact", contactForm);
      setContactStatus({
        show: true,
        type: "success",
        message: "✅ Message sent successfully! We will contact you soon.",
      });
      setContactForm({
        firstName: "",
        lastName: "",
        email: "",
        projectType: "",
        message: "",
      });
      setTimeout(
        () => setContactStatus({ show: false, type: "success", message: "" }),
        5000,
      );
    } catch {
      setContactStatus({
        show: true,
        type: "error",
        message: "❌ Failed to send message. Please try again.",
      });
      setTimeout(
        () => setContactStatus({ show: false, type: "error", message: "" }),
        5000,
      );
    }
  };

  return (
    <div ref={sectionsRef}>
      <Navbar />

      {/* HERO SECTION */}
      <section style={S.hero}>
        <div style={S.heroBg} />
        <div style={S.heroGrid} />
        <div style={S.heroContent}>
          <div style={S.eyebrow}>
            <div style={S.eyebrowLine} />
            <span style={S.eyebrowText}>Space Transformation Experts</span>
          </div>
          <h1 style={S.heroTitle}>
            We{" "}
            <em style={{ fontStyle: "italic", color: "var(--gold)" }}>
              reimagine
            </em>
            <br />
            spaces.
            <br />
            We build
            <br />
            legacies.
          </h1>
          <p style={S.heroSub}>
            From corporate offices to precision laboratories — Cupola transforms
            functional spaces into environments that inspire performance and
            reflect identity.
          </p>
          <div style={S.heroButtons}>
            <a
              href="#projects"
              style={{ ...S.btnPrimary }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.background = "#d4b85c")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.background =
                  "var(--gold)")
              }
            >
              View Our Work
            </a>
            <a href="#about" style={S.btnGhost}>
              Our Story <span>→</span>
            </a>
          </div>
        </div>

        <div style={S.heroStats}>
          {[
            ["50+", "Projects\nCompleted"],
            ["8+", "Years of\nExcellence"],
            ["100%", "Client\nSatisfaction"],
          ].map(([n, l]) => (
            <div key={n} style={S.stat}>
              <div style={S.statNum}>{n}</div>
              <div style={S.statLabel}>{l}</div>
            </div>
          ))}
        </div>
        <div style={S.scrollInd}>
          <div style={S.scrollLine} />
          <span style={S.scrollText}>Scroll</span>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section
        id="about"
        style={{ ...S.section, background: "var(--navy-mid)" }}
      >
        <div className="fade-up" style={S.aboutGrid}>
          <div>
            <div style={S.sectionEyebrow}>
              <div style={S.sectionEyebrowLine} />
              <span style={S.sectionEyebrowText}>Who We Are</span>
            </div>
            <h2 style={S.sectionTitle}>
              Precision,
              <br />
              <em style={{ fontStyle: "italic", color: "var(--gold)" }}>
                craftsmanship
              </em>
              ,<br />
              accountability.
            </h2>
            <p style={S.aboutP}>
              Cupola was founded on a single belief: that the spaces where
              people work, research, and create should be worthy of the
              ambitions pursued within them.
            </p>
            <p style={S.aboutP}>
              We are a team of architects, designers, and builders specializing
              in the complete transformation of professional environments —
              delivering results that are both functional and extraordinary.
            </p>
            <div style={S.featureList}>
              {[
                [
                  "End-to-End Project Management",
                  "From concept through completion, we own every detail with full accountability.",
                ],
                [
                  "Technical Expertise",
                  "Specialists in laboratory-grade fit-outs, MEP systems, and office interiors.",
                ],
                [
                  "Trusted by Leading Organizations",
                  "Including GWP offices, research facilities, and corporate headquarters.",
                ],
              ].map(([title, desc]) => (
                <div key={title} style={S.feature}>
                  <div style={S.featureDot} />
                  <div style={S.featureText}>
                    <strong style={S.featureStrong}>{title}</strong>
                    {desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ position: "relative" }}>
            <div style={S.imgPlaceholder}>
              <img
                src={ABOUT_IMAGE}
                alt="Modern office interior by Cupola"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
            <div style={S.imgAccent}>
              <span style={S.accentNum}>8+</span>
              <span style={S.accentLabel}>Years of Excellence</span>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section
        id="services"
        style={{ ...S.section, background: "var(--navy)" }}
      >
        <div className="fade-up" style={S.servicesIntro}>
          <div>
            <div style={S.sectionEyebrow}>
              <div style={S.sectionEyebrowLine} />
              <span style={S.sectionEyebrowText}>What We Do</span>
            </div>
            <h2 style={S.sectionTitle}>
              Our{" "}
              <em style={{ fontStyle: "italic", color: "var(--gold)" }}>
                Services
              </em>
            </h2>
          </div>
          <p style={S.servicesDesc}>
            Every project begins with listening. We understand your
            requirements, brand identity, and vision — then build an environment
            that exceeds expectations.
          </p>
        </div>
        <div className="fade-up" style={S.servicesGrid}>
          {SERVICES.map((s) => (
            <div
              key={s.num}
              style={S.serviceCard}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.background =
                  "var(--navy-mid)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.background =
                  "var(--navy)")
              }
            >
              <div style={S.serviceNum}>{s.num}</div>
              <div style={S.serviceTitle}>{s.title}</div>
              <p style={S.serviceDesc}>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section
        id="projects"
        style={{ ...S.section, background: "var(--navy-mid)" }}
      >
        <div className="fade-up" style={S.projectsHeader}>
          <div>
            <div style={S.sectionEyebrow}>
              <div style={S.sectionEyebrowLine} />
              <span style={S.sectionEyebrowText}>Our Work</span>
            </div>
            <h2 style={S.sectionTitle}>
              Selected{" "}
              <em style={{ fontStyle: "italic", color: "var(--gold)" }}>
                Projects
              </em>
            </h2>
          </div>
        </div>
        <div className="fade-up" style={S.projectsGrid}>
          {PROJECTS.map((p) => (
            <div
              key={p.name}
              style={{
                ...S.projectCard,
                backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.5)), url(${p.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
              onClick={() => setSelectedProject(p)}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.02)";
                const ov = e.currentTarget.querySelector(".ov") as HTMLElement;
                if (ov) ov.style.opacity = "1";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                const ov = e.currentTarget.querySelector(".ov") as HTMLElement;
                if (ov) ov.style.opacity = "0";
              }}
            >
              <div style={S.projectLabel}>
                <span style={S.projectLabelTag}>{p.tag}</span>
                <span style={S.projectLabelName}>{p.name}</span>
              </div>
              <div
                className="ov"
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(to top, rgba(11,22,40,0.95) 0%, rgba(11,22,40,0.4) 100%)",
                  opacity: 0,
                  transition: "opacity 0.4s",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-end",
                  padding: "1.8rem",
                }}
              >
                <span
                  style={{
                    fontSize: "0.6rem",
                    fontWeight: 500,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "var(--gold)",
                    marginBottom: "0.4rem",
                  }}
                >
                  {p.tag}
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.4rem",
                    color: "var(--white)",
                  }}
                >
                  {p.name}
                </span>
                <span
                  style={{
                    fontSize: "0.72rem",
                    color: "rgba(248,244,237,0.6)",
                    marginTop: "0.3rem",
                  }}
                >
                  {p.detail}
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="fade-up" style={S.projectsGrid2}>
          {PROJECTS2.map((p) => (
            <div
              key={p.name}
              style={{
                ...S.projectCardWide,
                backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.5)), url(${p.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
              onClick={() => setSelectedProject(p)}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.02)";
                const ov = e.currentTarget.querySelector(".ov") as HTMLElement;
                if (ov) ov.style.opacity = "1";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                const ov = e.currentTarget.querySelector(".ov") as HTMLElement;
                if (ov) ov.style.opacity = "0";
              }}
            >
              <div style={S.projectLabel}>
                <span style={S.projectLabelTag}>{p.tag}</span>
                <span style={S.projectLabelName}>{p.name}</span>
              </div>
              <div
                className="ov"
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(to top, rgba(11,22,40,0.95) 0%, rgba(11,22,40,0.4) 100%)",
                  opacity: 0,
                  transition: "opacity 0.4s",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-end",
                  padding: "1.8rem",
                }}
              >
                <span
                  style={{
                    fontSize: "0.6rem",
                    fontWeight: 500,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "var(--gold)",
                    marginBottom: "0.4rem",
                  }}
                >
                  {p.tag}
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.4rem",
                    color: "var(--white)",
                  }}
                >
                  {p.name}
                </span>
                <span
                  style={{
                    fontSize: "0.72rem",
                    color: "rgba(248,244,237,0.6)",
                    marginTop: "0.3rem",
                  }}
                >
                  {p.detail}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TEAM SECTION */}
      <section id="team" style={{ ...S.section, background: "var(--navy)" }}>
        <div className="fade-up">
          <div style={S.sectionEyebrow}>
            <div style={S.sectionEyebrowLine} />
            <span style={S.sectionEyebrowText}>Our People</span>
          </div>
          <h2 style={S.sectionTitle}>
            The Team{" "}
            <em style={{ fontStyle: "italic", color: "var(--gold)" }}>
              Behind
            </em>
            <br />
            Every Project
          </h2>
        </div>
        <div className="fade-up" style={S.teamGrid}>
          {TEAM.map((m) => (
            <div key={m.name}>
              <div style={S.teamPhoto}>
                <img src={m.photo} alt={m.name} style={S.teamPhotoImg} />
              </div>
              <div style={S.teamName}>{m.name}</div>
              <div style={S.teamRole}>{m.role}</div>
              <p style={S.teamBio}>{m.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section
        id="contact"
        style={{
          ...S.section,
          background: "var(--navy-mid)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: "-2vw",
            top: "50%",
            transform: "translateY(-50%)",
            fontFamily: "var(--font-display)",
            fontSize: "18vw",
            fontWeight: 600,
            color: "rgba(201,168,76,0.03)",
            letterSpacing: "-0.02em",
            pointerEvents: "none",
            lineHeight: 1,
          }}
        >
          CUPOLA
        </div>
        <div className="fade-up" style={{ position: "relative", zIndex: 1 }}>
          <div style={S.sectionEyebrow}>
            <div style={S.sectionEyebrowLine} />
            <span style={S.sectionEyebrowText}>Start a Project</span>
          </div>
          <h2 style={S.sectionTitle}>
            Let's build
            <br />
            something{" "}
            <em style={{ fontStyle: "italic", color: "var(--gold)" }}>
              remarkable
            </em>
            .
          </h2>
        </div>
        <div
          className="fade-up"
          style={{ ...S.contactGrid, position: "relative", zIndex: 1 }}
        >
          <div style={S.contactInfo}>
            {[
              ["Location", "Tbilisi, Georgia"],
              ["Email", "hello@cupola.ge"],
              ["Phone", "+995 000 000 000"],
              ["Working Hours", "Mon–Fri, 9:00–18:00"],
            ].map(([label, value]) => (
              <div key={label}>
                <div style={S.contactItemLabel}>{label}</div>
                <div style={S.contactItemValue}>{value}</div>
              </div>
            ))}
          </div>

          <form
            onSubmit={handleContactSubmit}
            style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}
          >
            <div style={S.formRow}>
              <div>
                <label style={S.formLabel}>First Name</label>
                <input
                  style={S.formInput}
                  value={contactForm.firstName}
                  onChange={(e) =>
                    setContactForm({
                      ...contactForm,
                      firstName: e.target.value,
                    })
                  }
                  required
                  onFocus={(e) =>
                    ((e.target as HTMLInputElement).style.borderColor =
                      "rgba(201,168,76,0.6)")
                  }
                  onBlur={(e) =>
                    ((e.target as HTMLInputElement).style.borderColor =
                      "rgba(201,168,76,0.2)")
                  }
                />
              </div>
              <div>
                <label style={S.formLabel}>Last Name</label>
                <input
                  style={S.formInput}
                  value={contactForm.lastName}
                  onChange={(e) =>
                    setContactForm({ ...contactForm, lastName: e.target.value })
                  }
                  required
                  onFocus={(e) =>
                    ((e.target as HTMLInputElement).style.borderColor =
                      "rgba(201,168,76,0.6)")
                  }
                  onBlur={(e) =>
                    ((e.target as HTMLInputElement).style.borderColor =
                      "rgba(201,168,76,0.2)")
                  }
                />
              </div>
            </div>

            <div>
              <label style={S.formLabel}>Email Address</label>
              <input
                type="email"
                style={S.formInput}
                value={contactForm.email}
                onChange={(e) =>
                  setContactForm({ ...contactForm, email: e.target.value })
                }
                required
                onFocus={(e) =>
                  ((e.target as HTMLInputElement).style.borderColor =
                    "rgba(201,168,76,0.6)")
                }
                onBlur={(e) =>
                  ((e.target as HTMLInputElement).style.borderColor =
                    "rgba(201,168,76,0.2)")
                }
              />
            </div>

            <div>
              <label style={S.formLabel}>Project Type</label>
              <select
                style={{ ...S.formInput, color: "#fff", background: "#0f1a2e" }}
                value={contactForm.projectType}
                onChange={(e) =>
                  setContactForm({
                    ...contactForm,
                    projectType: e.target.value,
                  })
                }
                required
              >
                <option
                  value=""
                  disabled
                  style={{ color: "#888", background: "#0f1a2e" }}
                >
                  Select project type...
                </option>
                <option
                  value="Office"
                  style={{ color: "#fff", background: "#0f1a2e" }}
                >
                  Office
                </option>
                <option
                  value="Laboratory"
                  style={{ color: "#fff", background: "#0f1a2e" }}
                >
                  Laboratory
                </option>
                <option
                  value="Commercial"
                  style={{ color: "#fff", background: "#0f1a2e" }}
                >
                  Commercial
                </option>
                <option
                  value="Residential"
                  style={{ color: "#fff", background: "#0f1a2e" }}
                >
                  Residential
                </option>
              </select>
            </div>

            <div>
              <label style={S.formLabel}>Your Message</label>
              <textarea
                style={{ ...S.formInput, minHeight: 120, resize: "vertical" }}
                value={contactForm.message}
                onChange={(e) =>
                  setContactForm({ ...contactForm, message: e.target.value })
                }
                required
                onFocus={(e) =>
                  ((e.target as HTMLTextAreaElement).style.borderColor =
                    "rgba(201,168,76,0.6)")
                }
                onBlur={(e) =>
                  ((e.target as HTMLTextAreaElement).style.borderColor =
                    "rgba(201,168,76,0.2)")
                }
              />
            </div>

            {contactStatus.show && (
              <div
                style={{
                  padding: "0.75rem",
                  background:
                    contactStatus.type === "success"
                      ? "#4caf8220"
                      : "#ff6b6b20",
                  color:
                    contactStatus.type === "success" ? "#4caf82" : "#ff6b6b",
                  fontSize: "0.75rem",
                  textAlign: "center",
                }}
              >
                {contactStatus.message}
              </div>
            )}

            <button
              type="submit"
              style={S.submitBtn}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLButtonElement).style.background =
                  "#d4b85c")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLButtonElement).style.background =
                  "var(--gold)")
              }
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={S.footer}>
        <div style={S.footerLogo}>CUPOLA.</div>
        <div
          style={{ display: "flex", gap: "2rem", flexWrap: "wrap" as const }}
        >
          {["About", "Services", "Projects", "Contact"].map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              style={{
                fontSize: "0.65rem",
                color: "rgba(248,244,237,0.4)",
                letterSpacing: "0.1em",
                transition: "color 0.3s",
                textDecoration: "none",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.color = "var(--gold)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.color =
                  "rgba(248,244,237,0.4)")
              }
            >
              {l}
            </a>
          ))}
        </div>
        <div style={S.footerCopy}>© 2025 Cupola. All rights reserved.</div>
      </footer>

      {/* PROJECT MODAL */}
      {selectedProject && (
        <div style={S.modalOverlay} onClick={() => setSelectedProject(null)}>
          <div style={S.modalContent} onClick={(e) => e.stopPropagation()}>
            <button
              style={S.modalClose}
              onClick={() => setSelectedProject(null)}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLButtonElement).style.background =
                  "rgba(201,168,76,0.6)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLButtonElement).style.background =
                  "rgba(0,0,0,0.5)")
              }
            >
              ×
            </button>
            <img
              src={selectedProject.image}
              alt={selectedProject.name}
              style={S.modalImage}
            />
            <div style={S.modalBody}>
              <div style={S.modalTag}>{selectedProject.tag}</div>
              <div style={S.modalTitle}>{selectedProject.name}</div>
              <div style={S.modalDetail}>{selectedProject.detail}</div>
              <div style={S.modalDescription}>
                {selectedProject.description}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
