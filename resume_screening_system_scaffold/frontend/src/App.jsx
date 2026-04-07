import React, { useMemo, useState } from "react";

export default function App() {
  const [jobTitle, setJobTitle] = useState("Frontend Developer");
  const [jobDescription, setJobDescription] = useState("");
  const [file, setFile] = useState(null);
  const [apiResults, setApiResults] = useState([]);
  const [loading, setLoading] = useState(false);

  // 🔥 HANDLE SCREENING
  const handleScreening = async () => {
    if (!file) {
      alert("Please upload resume");
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append("jd", jobDescription);
    formData.append("resumes", file);

    try {
      const res = await fetch("https://resume-screening-system-2.onrender.com/analyze", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      // 🔥 FORMAT DATA FOR UI
      const formatted = data.results.map((item, index) => ({
        id: index + 1,
        name: item.name,
        role: jobTitle,
        score: item.score,
        skills: item.skills,
        gaps: item.missing_skills,
        status: item.status,
      }));

      setApiResults(formatted);
    } catch (err) {
      console.error(err);
      alert("Backend error");
    }

    setLoading(false);
  };

  const bestCandidate = useMemo(() => {
    return apiResults.length > 0
      ? apiResults.reduce((max, c) => (c.score > max.score ? c : max), apiResults[0])
      : null;
  }, [apiResults]);

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1>🚀 AI Resume Screening System</h1>

      {/* Job Title */}
      <input
        type="text"
        value={jobTitle}
        onChange={(e) => setJobTitle(e.target.value)}
        placeholder="Job Title"
        style={{ width: "100%", marginTop: "10px", padding: "10px" }}
      />

      {/* Job Description */}
      <textarea
        placeholder="Enter Job Description"
        value={jobDescription}
        onChange={(e) => setJobDescription(e.target.value)}
        style={{ width: "100%", height: "120px", marginTop: "10px" }}
      />

      {/* File Upload */}
      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
        style={{ marginTop: "15px" }}
      />

      {/* Button */}
      <button
        onClick={handleScreening}
        style={{
          marginTop: "20px",
          padding: "12px 25px",
          background: "#0f172a",
          color: "white",
          border: "none",
          cursor: "pointer",
          borderRadius: "8px",
        }}
      >
        {loading ? "Processing..." : "Run Screening"}
      </button>

      {/* BEST CANDIDATE */}
      {bestCandidate && (
        <div style={{ marginTop: "30px", padding: "15px", background: "#ecfdf5" }}>
          <h2>🏆 Best Candidate</h2>
          <p><b>Name:</b> {bestCandidate.name}</p>
          <p><b>Score:</b> {bestCandidate.score}%</p>
          <p><b>Status:</b> {bestCandidate.status}</p>
        </div>
      )}

      {/* RESULTS */}
      {apiResults.length > 0 && (
        <div style={{ marginTop: "30px" }}>
          <h2>📊 All Candidates</h2>

          {apiResults.map((c, i) => (
            <div key={i} style={{ border: "1px solid #ddd", padding: "15px", marginBottom: "10px" }}>
              <p><b>Name:</b> {c.name}</p>
              <p><b>Score:</b> {c.score}%</p>
              <p><b>Status:</b> {c.status}</p>
              <p><b>Skills:</b> {c.skills.join(", ")}</p>
              <p><b>Missing Skills:</b> {c.gaps.join(", ")}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
