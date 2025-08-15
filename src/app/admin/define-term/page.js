"use client";

import "../../../admin_asset/css/define-term.css";


import Image from "next/image";
import Link from "next/link";

export default function DefineTermPage() {
  return (
    <>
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
          Define Term
        </h1>

        <div className="form-section">
          <h2>Add Term</h2>
          <form id="termForm">
            <input type="text" id="termName" placeholder="Term Name (e.g. Term 1)" required />
            <input type="text" id="termDesc" placeholder="Description (e.g. Mid-Year, Semester)" required />
            <button type="submit">Add Term</button>
          </form>
        </div>

        <div className="table-section">
          <h2>Defined Terms</h2>
          <table>
            <thead>
              <tr>
                <th>Term</th>
                <th>Description</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody id="termTable">
              {/* Dynamic rows */}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
