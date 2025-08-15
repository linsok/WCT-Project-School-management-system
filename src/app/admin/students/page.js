"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import "../../../admin_asset/css/sidebar.css";
import "../../../admin_asset/css/students.css";



export default function Students() {
  const [students, setStudents] = useState([]);
  const [filters, setFilters] = useState({
    id: "",
    name: "",
    dept: "",
    class: "",
    gen: "",
  });

  useEffect(() => {
  const fetchStudents = async () => {
    try {
      const res = await fetch("http://localhost:1337/api/students");
      const json = await res.json();
      // Extract data array and map attributes
      const studentsData = json.data.map(item => ({
        id: item.id,
        ...item.attributes
      }));
      setStudents(studentsData); // now students is an array
    } catch (err) {
      console.error(err);
    }
  };
  fetchStudents();
}, []);


  const filteredStudents = students.filter((s) =>
    (s.id || '').toString().toLowerCase().includes(filters.id.toLowerCase()) &&
    s.name.toLowerCase().includes(filters.name.toLowerCase()) &&
    (s.department_name || "").toLowerCase().includes(filters.dept.toLowerCase()) &&
    (s.class_name || "").toLowerCase().includes(filters.class.toLowerCase()) &&
    (s.generation || "").toLowerCase().includes(filters.gen.toLowerCase())
  );

  const handleFilterChange = (e) => {
    const { id, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [id.replace("Input", "")]: value,
    }));
  };

  return (
    <>
      {/* Sidebar */}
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
            window.location.href = "/login";
          }}
          style={{ background: "none", border: "none", cursor: "pointer", color: "inherit", font: "inherit", padding: 0 }}
        >
          <i className="fas fa-user-circle"></i> Logout
        </button>
      </div>

      {/* Main content */}
      <div className="main">
        <h1>Students</h1>

        {/* Search Filters */}
        <div className="search-box">
          <input
            type="text"
            id="idInput"
            placeholder="Search by ID"
            value={filters.id}
            onChange={handleFilterChange}
          />
          <input
            type="text"
            id="nameInput"
            placeholder="Search by Name"
            value={filters.name}
            onChange={handleFilterChange}
          />
          <input
            type="text"
            id="deptInput"
            placeholder="Search by Department"
            value={filters.dept}
            onChange={handleFilterChange}
          />
          <input
            type="text"
            id="classInput"
            placeholder="Search by Class"
            value={filters.class}
            onChange={handleFilterChange}
          />
          <input
            type="text"
            id="genInput"
            placeholder="Search by Generation"
            value={filters.gen}
            onChange={handleFilterChange}
          />
        </div>

        {/* Student Table */}
        <div className="student-table">
          <table id="studentTable">
            <thead>
              <tr>
                <th>Student ID</th>
                <th>Full Name</th>
                <th>Gender</th>
                <th>Department</th>
                <th>Class</th>
                <th>Generation</th>
                <th>Email</th>
              </tr>
            </thead>
            <tbody>
  {filteredStudents.map((student, index) => (
    <tr key={student.id}>
      <td>{`S${String(index + 1).padStart(3, "0")}`}</td>
      <td>{student.name}</td>
      <td>{student.gender}</td>
      <td>{student.department_name}</td>
      <td>{student.class_name}</td>
      <td>{student.generation}</td>
      <td>{student.email}</td>
    </tr>
  ))}
  {filteredStudents.length === 0 && (
    <tr>
      <td colSpan={7} style={{ textAlign: "center" }}>No students found.</td>
    </tr>
  )}
</tbody>

          </table>
        </div>

        {/* Plus button */}
        <Link href="/admin/student-management" className="plus-button">
          <i className="fas fa-plus"></i>
        </Link>
      </div>
    </>
  );
}
