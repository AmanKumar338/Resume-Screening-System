import React, { useMemo, useState } from "react";
import { Award, BarChart3, CheckCircle2, FileText, Filter, LayoutDashboard, Search, ShieldCheck, Sparkles, Upload, Wand2, XCircle } from "lucide-react";
import { BarChart, Bar, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const candidatesSeed = [
  {
    id: 1,
    name: "Ananya Sharma",
    role: "Frontend Developer",
    score: 92,
    experience: "2.5 yrs",
    education: "B.Tech CSE",
    skills: ["React", "TypeScript", "Tailwind", "UI/UX"],
    gaps: ["Node.js"],
    status: "Shortlisted",
    summary: "Strong match on frontend stack, good project portfolio, and consistent keyword alignment with the JD."
  },
  {
    id: 2,
    name: "Rahul Verma",
    role: "Software Engineer",
    score: 85,
    experience: "1.8 yrs",
    education: "B.Tech IT",
    skills: ["Java", "DSA", "Spring Boot", "SQL"],
    gaps: ["Cloud", "System Design"],
    status: "Shortlisted",
    summary: "Good backend profile with strong problem-solving skills and relevant project experience."
  },
  {
    id: 3,
    name: "Priya Singh",
    role: "Data Analyst",
    score: 78,
    experience: "1 yr",
    education: "BCA",
    skills: ["Python", "Power BI", "Pandas", "Excel"],
    gaps: ["SQL Advanced", "Statistics"],
    status: "Review",
    summary: "Useful analytics background, but the system detected a few missing technical keywords for this role."
  },
  {
    id: 4,
    name: "Karan Yadav",
    role: "Intern",
    score: 64,
    experience: "Fresher",
    education: "B.Tech CSE",
    skills: ["HTML", "CSS", "JavaScript"],
    gaps: ["React", "API Integration", "Testing"],
    status: "Rejected",
    summary: "Basic web knowledge present, but the current resume does not satisfy the core job requirements."
  }
];

const scoreDistribution = [
  { bucket: "90-100", value: 1 },
  { bucket: "80-89", value: 1 },
  { bucket: "70-79", value: 1 },
  { bucket: "<70", value: 1 }
];

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

function scoreTone(score) {
  if (score >= 90) return "linear-gradient(90deg,#10b981,#14b8a6)";
  if (score >= 80) return "linear-gradient(90deg,#0ea5e9,#2563eb)";
  if (score >= 70) return "linear-gradient(90deg,#f59e0b,#f97316)";
  return "linear-gradient(90deg,#fb7185,#ef4444)";
}

function StatCard({ icon: Icon, label, value, hint, accent }) {
  return (
    <div className="panel stat">
      <div>
        <p style={{ margin: 0, color: "var(--muted)", fontSize: 14 }}>{label}</p>
        <div style={{ marginTop: 10, display: "flex", alignItems: "end", gap: 8 }}>
          <h3>{value}</h3>
          <span style={{ paddingBottom: 3, color: "var(--muted)", fontSize: 12 }}>{hint}</span>
        </div>
      </div>
      <div className="icon" style={{ background: accent }}>
        <Icon size={18} />
      </div>
    </div>
  );
}

function Chip({ children }) {
  return <span className="chip">{children}</span>;
}

function CandidateRow({ candidate, selected, onClick }) {
  return (
    <button className={classNames("item", selected && "active")} onClick={onClick}>
      <div className="itemTop">
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
            <span className="name">{candidate.name}</span>
            <span className="chip" style={{ background: "#f1f5f9" }}>{candidate.status}</span>
          </div>
          <div className="meta">{candidate.role} • {candidate.experience} • {candidate.education}</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 12, color: "var(--muted)" }}>Score</div>
          <div className="score">{candidate.score}%</div>
        </div>
      </div>
      <div className="chipRow">
        {candidate.skills.slice(0, 4).map((skill) => <Chip key={skill}>{skill}</Chip>)}
      </div>
    </button>
  );
}

export default function App() {
  const [selectedId, setSelectedId] = useState(candidatesSeed[0].id);
  const [search, setSearch] = useState("");
  const [minScore, setMinScore] = useState(0);
  const [resumeName, setResumeName] = useState("resume_ananya_sharma.pdf");
  const [jobTitle, setJobTitle] = useState("Frontend Developer");
  const [jobDescription, setJobDescription] = useState(
    "We are hiring a Frontend Developer with strong React, TypeScript, and Tailwind skills. The candidate should understand API integration, Git workflows, and responsive UI design."
  );

  const filteredCandidates = useMemo(() => {
    return candidatesSeed
      .filter((c) => c.score >= minScore)
      .filter((c) => {
        const q = search.toLowerCase();
        return (
          c.name.toLowerCase().includes(q) ||
          c.role.toLowerCase().includes(q) ||
          c.skills.some((s) => s.toLowerCase().includes(q))
        );
      })
      .sort((a, b) => b.score - a.score);
  }, [search, minScore]);

  const selected = useMemo(
    () => candidatesSeed.find((c) => c.id === selectedId) || candidatesSeed[0],
    [selectedId]
  );

  const avgScore = Math.round(candidatesSeed.reduce((sum, c) => sum + c.score, 0) / candidatesSeed.length);
  const shortlistCount = candidatesSeed.filter((c) => c.score >= 80).length;

  return (
    <div className="container">
      <div className="shell">
        <div style={{ padding: "28px 28px 0" }}>
          <span className="badge">
            <Sparkles size={16} />
            AI Resume Screening Dashboard
          </span>

          <div className="hero" style={{ padding: 0, marginTop: 16 }}>
            <div>
              <h1>Smart hiring with a clean, modern interface.</h1>
              <p className="sub">
                Upload resumes, paste the job description, and instantly see match scores, candidate rankings,
                explainable feedback, and skill gaps.
              </p>

              <div className="grid4">
                <StatCard icon={BarChart3} label="Average match" value={`${avgScore}%`} hint="overall" accent="linear-gradient(135deg,#2563eb,#4f46e5)" />
                <StatCard icon={Award} label="Shortlisted" value={shortlistCount} hint="candidates" accent="linear-gradient(135deg,#10b981,#0f766e)" />
                <StatCard icon={CheckCircle2} label="Skills matched" value="6" hint="keywords" accent="linear-gradient(135deg,#f59e0b,#ea580c)" />
                <StatCard icon={XCircle} label="Missing skills" value="3" hint="gaps" accent="linear-gradient(135deg,#e11d48,#dc2626)" />
              </div>
            </div>

            <div className="panel" style={{ padding: 18, background: "#0f172a", color: "white" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, fontWeight: 700 }}>
                <ShieldCheck size={18} color="#86efac" />
                Explainable AI
              </div>
              <p style={{ margin: "8px 0 0", color: "#cbd5e1", lineHeight: 1.6 }}>
                Transparent selection, not black-box scoring.
              </p>
              <div style={{ marginTop: 16, padding: 16, borderRadius: 18, background: "rgba(255,255,255,.06)" }}>
                <div style={{ fontSize: 13, color: "#cbd5e1" }}>Current candidate</div>
                <div style={{ marginTop: 6, fontSize: 22, fontWeight: 800 }}>{selected.name}</div>
                <div style={{ marginTop: 4, color: "#cbd5e1" }}>{selected.role}</div>
                <div style={{ marginTop: 14, height: 10, borderRadius: 999, background: "rgba(255,255,255,.1)", overflow: "hidden" }}>
                  <div style={{ width: `${selected.score}%`, height: "100%", borderRadius: 999, background: scoreTone(selected.score) }} />
                </div>
              </div>
            </div>
          </div>

          <div className="content">
            <div>
              <div className="panel section">
                <h2>Upload & Job Input</h2>
                <p className="lead">Clean recruiter-friendly input section with file preview and JD editor.</p>

                <div style={{ marginTop: 18 }} className="file">
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{ width: 48, height: 48, borderRadius: 16, background: "var(--blue)", display: "grid", placeItems: "center", color: "#fff" }}>
                      <FileText size={20} />
                    </div>
                    <div>
                      <div style={{ fontWeight: 700 }}>Resume uploaded</div>
                      <div style={{ color: "var(--muted)", fontSize: 14 }}>{resumeName}</div>
                    </div>
                  </div>
                  <label className="btn btn-ghost" style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                    <Upload size={16} /> Replace
                    <input hidden type="file" onChange={(e) => setResumeName(e.target.files?.[0]?.name || "resume.pdf")} />
                  </label>
                </div>

                <div className="input-grid">
                  <div className="field">
                    <label>Job Title</label>
                    <input value={jobTitle} onChange={(e) => setJobTitle(e.target.value)} type="text" />
                  </div>
                  <div className="field">
                    <label>Search Candidate</label>
                    <div style={{ position: "relative" }}>
                      <Search size={16} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "#94a3b8" }} />
                      <input
                        style={{ paddingLeft: 42 }}
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        type="text"
                        placeholder="Name / skill / role"
                      />
                    </div>
                  </div>
                </div>

                <div className="field" style={{ marginTop: 14 }}>
                  <label>Job Description</label>
                  <textarea value={jobDescription} onChange={(e) => setJobDescription(e.target.value)} />
                </div>

                <div className="actions">
                  <button className="btn btn-primary"><Wand2 size={16} style={{ marginRight: 8, verticalAlign: "text-bottom" }} />Run Screening</button>
                  <button className="btn btn-ghost">Export Report</button>
                </div>
              </div>

              <div className="panel section" style={{ marginTop: 22 }}>
                <h2>Explainable Results</h2>
                <p className="lead">This panel highlights why the selected candidate fits the role.</p>

                <div className="rightTop" style={{ marginTop: 18 }}>
                  <div className="scoreBox">
                    <div>
                      <div style={{ color: "#cbd5e1", fontSize: 13 }}>Selected candidate</div>
                      <div style={{ marginTop: 4, fontSize: 24, fontWeight: 800 }}>{selected.name}</div>
                      <div style={{ marginTop: 4, color: "#cbd5e1" }}>{selected.role}</div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: 52, fontWeight: 900, lineHeight: 1 }}>{selected.score}%</div>
                      <div style={{ color: "#86efac", fontWeight: 700, marginTop: 2 }}>
                        {selected.score >= 90 ? "Excellent match" : selected.score >= 80 ? "Strong match" : selected.score >= 70 ? "Good match" : "Needs improvement"}
                      </div>
                    </div>
                  </div>
                  <div className="progress"><div style={{ width: `${selected.score}%` }} /></div>
                </div>

                <div className="dual">
                  <div className="mini panel" style={{ background: "#f0fdf4" }}>
                    <h4 style={{ color: "var(--green)" }}>Matched skills</h4>
                    <div className="tags">
                      {selected.skills.map((skill) => <Chip key={skill}>{skill}</Chip>)}
                    </div>
                  </div>
                  <div className="mini panel" style={{ background: "#fffbeb" }}>
                    <h4 style={{ color: "var(--amber)" }}>Skill gaps</h4>
                    <div className="tags">
                      {selected.gaps.map((gap) => <Chip key={gap}>{gap}</Chip>)}
                    </div>
                  </div>
                </div>

                <div className="panel" style={{ marginTop: 14, padding: 16, background: "#f8fafc" }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#334155" }}>AI explanation</div>
                  <p style={{ margin: "8px 0 0", color: "var(--muted)", lineHeight: 1.7 }}>{selected.summary}</p>
                </div>
              </div>
            </div>

            <div>
              <div className="panel section">
                <h2 style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <Filter size={18} /> Candidate Ranking
                </h2>
                <p className="lead">Filter by score and search across names, roles, and skills.</p>

                <div style={{ marginTop: 16 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, marginBottom: 8 }}>
                    <span style={{ fontWeight: 700 }}>Minimum score</span>
                    <span style={{ color: "var(--muted)" }}>{minScore}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={minScore}
                    onChange={(e) => setMinScore(Number(e.target.value))}
                    style={{ width: "100%" }}
                  />
                </div>

                <div className="list">
                  {filteredCandidates.map((candidate) => (
                    <CandidateRow
                      key={candidate.id}
                      candidate={candidate}
                      selected={candidate.id === selectedId}
                      onClick={() => setSelectedId(candidate.id)}
                    />
                  ))}
                </div>
              </div>

              <div className="panel section" style={{ marginTop: 22 }}>
                <h2>Score distribution</h2>
                <p className="lead">A quick visual summary of screening output.</p>
                <div className="chartWrap">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={scoreDistribution}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                      <XAxis dataKey="bucket" tick={{ fill: "#64748B", fontSize: 12 }} />
                      <YAxis tick={{ fill: "#64748B", fontSize: 12 }} />
                      <Tooltip contentStyle={{ borderRadius: 16, border: "1px solid #E2E8F0" }} />
                      <Bar dataKey="value" fill="#2563eb" radius={[12, 12, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="panel section" style={{ marginTop: 22 }}>
                <h2 style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <LayoutDashboard size={18} /> Project highlights
                </h2>
                <div style={{ marginTop: 14, display: "grid", gap: 10 }}>
                  <div className="panel" style={{ padding: 14, background: "#f8fafc" }}>
                    <b>Explainable AI:</b> why selected / rejected
                  </div>
                  <div className="panel" style={{ padding: 14, background: "#f8fafc" }}>
                    <b>Skill Gap Analysis:</b> missing skills + suggestions
                  </div>
                  <div className="panel" style={{ padding: 14, background: "#f8fafc" }}>
                    <b>Custom Screening:</b> suitable for colleges and SMEs
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
