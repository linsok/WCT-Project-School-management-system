"use client";

import Image from "next/image";
import Link from "next/link";
import "../../../admin_asset/css/sidebar.css";        // adjust path if needed
import "../../../admin_asset/css/manage-grading.css"; // adjust path if needed

export default function ManageGradingPage() {
  // form submit handler for adding grades (example)
  function handleSubmit(e) {
    e.preventDefault();
    const gradeLetter = e.target.gradeLetter.value;
    const minScore = e.target.minScore.value;
    const maxScore = e.target.maxScore.value;

    // For now, just alert or console log
    alert(`Added Grade: ${gradeLetter}, Min: ${minScore}, Max: ${maxScore}`);

    // Reset form
    e.target.reset();
  }

  return (
    <div>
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
  onClick={() => {
    // Add any logout logic here (e.g., clearing tokens) if needed
    window.location.href = "/login";
  }}
  style={{ background: "none", border: "none", cursor: "pointer", color: "inherit", font: "inherit", padding: 0 }}
>
  <i className="fas fa-user-circle"></i> Logout
</button>
      </div>

      <div className="main">
        <h1>
          <Link href="/admin/academic-management" style={{ textDecoration: "none", color: "inherit" }}>
            <i className="fas fa-arrow-left"></i>
          </Link>
          Manage Grading System
        </h1>

        <div className="form-section">
          <h2>Add Grading Range</h2>
          <form id="gradeForm" onSubmit={handleSubmit}>
            <input type="text" id="gradeLetter" name="gradeLetter" placeholder="Grade Letter (e.g. A, B+)" required />
            <input type="number" id="minScore" name="minScore" placeholder="Minimum Score" required />
            <input type="number" id="maxScore" name="maxScore" placeholder="Maximum Score" required />
            <button type="submit">Add Grade</button>
          </form>
        </div>

        <div className="table-section">
          <h2>Grading Ranges</h2>
          <table>
            <thead>
              <tr>
                <th>Grade</th>
                <th>Min Score</th>
                <th>Max Score</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody id="gradeTable">
              {/* Grade data will appear here - add your dynamic rows here */}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
