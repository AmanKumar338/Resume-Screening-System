from flask import Flask, request, jsonify
from flask_cors import CORS
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
from werkzeug.utils import secure_filename
import PyPDF2
import os
import re

app = Flask(__name__)
CORS(app)

COMMON_SKILLS = [
    "python", "java", "c++", "react", "node", "sql", "machine learning",
    "data analysis", "html", "css", "javascript", "flask", "django",
    "typescript", "tailwind", "spring", "api", "git", "communication",
    "problem solving", "mongodb", "mysql"
]

def extract_text_from_pdf(file_storage):
    text = []
    reader = PyPDF2.PdfReader(file_storage)
    for page in reader.pages:
        text.append(page.extract_text() or "")
    return "\n".join(text).lower()

def clean_text(text: str) -> str:
    text = text.lower()
    text = re.sub(r"[^a-z0-9+\s#.-]", " ", text)
    text = re.sub(r"\s+", " ", text).strip()
    return text

def extract_skills(text: str):
    found = []
    for skill in COMMON_SKILLS:
        if skill in text:
            found.append(skill)
    return sorted(set(found))

def match_score(resume_text: str, jd_text: str) -> float:
    vectorizer = TfidfVectorizer(stop_words="english")
    vectors = vectorizer.fit_transform([resume_text, jd_text])
    score = cosine_similarity(vectors[0:1], vectors[1:2])[0][0]
    return round(score * 100, 2)

def status_from_score(score: float) -> str:
    if score >= 80:
        return "Shortlisted"
    if score >= 65:
        return "Review"
    return "Rejected"

@app.get("/health")
def health():
    return jsonify({"status": "ok"})

@app.route("/analyze", methods=["POST"])
def analyze():
    jd = request.form.get("jd", "")
    files = request.files.getlist("resumes")

    if not jd:
        return jsonify({"error": "Job description is required"}), 400
    if not files:
        return jsonify({"error": "At least one resume is required"}), 400

    jd_text = clean_text(jd)
    jd_skills = extract_skills(jd_text)

    results = []
    for file in files:
        filename = secure_filename(file.filename or "resume.pdf")
        resume_text = clean_text(extract_text_from_pdf(file))
        resume_skills = extract_skills(resume_text)

        score = match_score(resume_text, jd_text)
        missing_skills = sorted(list(set(jd_skills) - set(resume_skills)))

        results.append({
            "name": filename,
            "score": score,
            "skills": resume_skills,
            "missing_skills": missing_skills,
            "status": status_from_score(score),
            "explanation": "Score is based on TF-IDF + cosine similarity and skill matching."
        })

    results = sorted(results, key=lambda x: x["score"], reverse=True)

    return jsonify({
        "job_title": request.form.get("jobTitle", "Job Role"),
        "jd_skills": jd_skills,
        "count": len(results),
        "results": results
    })

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port, debug=True)
