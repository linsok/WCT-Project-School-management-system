"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import "../../../admin_asset/css/sidebar.css";
import "../../../admin_asset/css/student-score-calculation.css";

export default function StudentScoreCalculation() {
  const [classes, setClasses] = useState([]);
  const [generations, setGenerations] = useState([]);
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedGeneration, setSelectedGeneration] = useState("");
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch class & generation options
  useEffect(() => {
    async function fetchOptions() {
      try {
        const classRes = await fetch("/api/classes");
        const genRes = await fetch("/api/generations");
        if (!classRes.ok || !genRes.ok) throw new Error("Failed to fetch data");
        setClasses(await classRes.json());
        setGenerations(await genRes.json());
      } catch (err) {
        setError(err.message);
      }
    }
    fetchOptions();
  }, []);

  // Fetch students by class & generation
  useEffect(() => {
    if (!selectedClass || !selectedGeneration) return;
    async function fetchStudents() {
      setLoading(true);
      try {
        const res = await fetch(`/api/students?class=${selectedClass}&generation=${selectedGeneration}`);
        if (!res.ok) throw new Error("Failed to fetch students");
        const data = await res.json();
        // Initialize score fields
        const initialized = data.map(s => ({
          ...s,
          assignment: "",
          quiz: "",
          homework: "",
          attendance: "",
          midterm: "",
          final: "",
          total: "",
          gpa: ""
        }));
        setStudents(initialized);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchStudents();
  }, [selectedClass, selectedGeneration]);

  // Handle score input change + auto calculate
  function handleScoreChange(index, field, value) {
    const updated = [...students];
    updated[index][field] = value;

    const scoreFields = ["assignment", "quiz", "homework", "attendance", "midterm", "final"];
    let sum = 0;
    let count = 0;
    scoreFields.forEach(f => {
      const val = updated[index][f];
      if (val !== "" && val !== null && val !== undefined && val !== "None") {
        sum += Number(val);
        count++;
      }
    });

    updated[index].total = count > 0 ? (sum / count).toFixed(2) : "";
    updated[index].gpa =
      count > 0
        ? (sum / count >= 90 ? 4.0 :
           sum / count >= 80 ? 3.5 :
           sum / count >= 70 ? 3.0 :
           sum / count >= 60 ? 2.5 :
           sum / count >= 50 ? 2.0 : 0).toFixed(2)
        : "";

    setStudents(updated);
  }

  // Save scores to backend
  async function saveScores() {
    try {
      const res = await fetch("/api/scores", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(students)
      });
      if (!res.ok) throw new Error("Failed to save scores");
      alert("Scores saved successfully!");
    } catch (err) {
      alert(err.message);
    }
  }

  return (
    <>
      {/* Sidebar (unchanged) */}
      <div className="sidebar">
        <Image
          src="https://upload.wikimedia.org/wikipedia/km/e/ee/Rupp_logo.png"
          alt="Logo"
          width={50}
          height={50}
          className="logo"
        />
        <h2>Admin Panel</h2>
        <Link href="/admin/dashboard"><i className="fas fa-tachometer-alt"></i> Dashboard</Link>
        <Link href="/admin/students"><i className="fas fa-user-graduate"></i> Students</Link>
        <Link href="/admin/teachers"><i className="fas fa-chalkboard-teacher"></i> Teachers</Link>
        <Link href="/admin/subjects"><i className="fas fa-book"></i> Subjects</Link>
        <Link href="/admin/academic-management"><i className="fas fa-cog"></i> Academic Management</Link>
        <button
          className="logout-btn"
          onClick={() => { window.location.href = "/login"; }}
          style={{ background: "none", border: "none", cursor: "pointer", color: "inherit", font: "inherit", padding: 0 }}
        >
          <i className="fas fa-user-circle"></i> Logout
        </button>
      </div>

      {/* Main content */}
      <div className="main">
        <h1>
          <Link href="/admin/academic-management" style={{ textDecoration: "none", color: "inherit" }}>
            <i className="fas fa-arrow-left"></i>
          </Link>
          Student Score Calculation
        </h1>

        <div className="form-section">
          {/* Class & Generation Selectors */}
          <select value={selectedClass} onChange={e => setSelectedClass(e.target.value)}>
            <option value="">Select Class</option>
            {classes.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>

          <select value={selectedGeneration} onChange={e => setSelectedGeneration(e.target.value)}>
            <option value="">Select Generation</option>
            {generations.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
          </select>
        </div>

        <div className="table-section">
          {loading ? (
            <p>Loading students...</p>
          ) : error ? (
            <p style={{ color: "red" }}>{error}</p>
          ) : (
            <>
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Gender</th>
                    <th>Assignment</th>
                    <th>Quiz</th>
                    <th>Homework</th>
                    <th>Attendance</th>
                    <th>Midterm</th>
                    <th>Final</th>
                    <th>Total</th>
                    <th>GPA</th>
                  </tr>
                </thead>
                <tbody>
                  {students.length === 0 ? (
                    <tr>
                      <td colSpan={10} style={{ textAlign: "center" }}>No students found</td>
                    </tr>
                  ) : (
                    students.map((stu, idx) => (
                      <tr key={stu.id}>
                        <td>{stu.name}</td>
                        <td>{stu.gender}</td>
                        {["assignment", "quiz", "homework", "attendance", "midterm", "final"].map(field => (
                          <td key={field}>
                            <input
                              type="text"
                              value={stu[field] || ""}
                              onChange={e => handleScoreChange(idx, field, e.target.value)}
                            />
                          </td>
                        ))}
                        <td>{stu.total}</td>
                        <td>{stu.gpa}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
              {students.length > 0 && (
                <button onClick={saveScores} style={{ marginTop: "10px" }}>
                  Save All Scores
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
}
