"use client";
import "../../../admin_asset/css/admin.css";
 // ✅ Corrected path




import Image from "next/image";
import Link from "next/link";

export default function AcademicManagementPage() {
  return (
    <div className="page-wrapper">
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
        <h1>Academic Management</h1>
        <div className="card-container">
          <Card href="/admin/set-academic-year" icon="fas fa-calendar-alt" title="Set Academic Year" />
          <Card href="/admin/define-term" icon="fas fa-calendar-week" title="Define Terms" />
          <Card href="/admin/manage-grading" icon="fas fa-clipboard-list" title="Manage Grading System" />
          <Card href="/admin/subject-management" icon="fas fa-book-open" title="Subject Management" />
          <Card href="/admin/teacher-management" icon="fas fa-user-tie" title="Teacher Management" />
          <Card href="/admin/class-schedule" icon="fas fa-calendar" title="Class Schedule Management" />
          <Card href="/admin/student-management" icon="fas fa-users" title="Student Management" />
          <Card href="/admin/student-score-calculation" icon="fas fa-users" title="Student Score Calculation" />
          <Card href="/admin/security-management" icon="fas fa-users" title="Security Management" />

        </div>
      </div>
    </div>
  );
}

function Card({ href, icon, title }) {
  return (
    <Link href={href} className="card" style={{ textDecoration: "none", color: "black" }}>
      <i className={icon}></i>
      <h3>{title}</h3>
    </Link>
  );
}
