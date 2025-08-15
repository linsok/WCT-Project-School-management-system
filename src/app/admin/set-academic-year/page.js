"use client";

import Image from "next/image";
import Link from "next/link";
import "../../../admin_asset/css/sidebar.css";
import "../../../admin_asset/css/set-academic-year.css";
import { useState } from "react";

export default function SetAcademicYear() {
  const [years, setYears] = useState([]);

  function handleSubmit(e) {
    e.preventDefault();
    const yearName = e.target.yearName.value.trim();
    if (yearName && !years.includes(yearName)) {
      setYears([...years, yearName]);
      e.target.reset();
    }
  }

  function handleDelete(yearToDelete) {
    setYears(years.filter(year => year !== yearToDelete));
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
          Set Academic Year
        </h1>

        <div className="form-section">
          <h2>Add Academic Year</h2>
          <form id="yearForm" onSubmit={handleSubmit}>
            <input
              type="text"
              id="yearName"
              name="yearName"
              placeholder="Academic Year (e.g. 2024-2025)"
              required
            />
            <button type="submit">Add Year</button>
          </form>
        </div>

        <div className="table-section">
          <h2>Academic Years</h2>
          <table>
            <thead>
              <tr>
                <th>Academic Year</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody id="yearTable">
              {years.map((year) => (
                <tr key={year}>
                  <td>{year}</td>
                  <td>
                    <button onClick={() => handleDelete(year)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
