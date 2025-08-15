'use client';
import React, { useState, useEffect } from 'react';  // added useEffect
import Link from 'next/link';
import '@admin_asset/css/sidebar.css';
import '@admin_asset/css/subjects.css';




export default function SubjectsPage() {
  const [filter, setFilter] = useState({
    id: '',
    name: '',
    dept: '',
  });

  const [subjects, setSubjects] = useState([]); // fetched subjects state

  // Fetch subjects from backend API on component mount
  useEffect(() => {
    async function fetchSubjects() {
      try {
        const res = await fetch('/api/subjects'); // Your backend API endpoint
        if (!res.ok) throw new Error('Failed to fetch subjects');
        const data = await res.json();
        setSubjects(data);
      } catch (error) {
        console.error('Error loading subjects:', error);
      }
    }
    fetchSubjects();
  }, []);

  // Filter subjects based on user input
  const filteredSubjects = subjects.filter(
    (s) =>
     String(s.id).toLowerCase().includes(filter.id)&&
      s.name.toLowerCase().includes(filter.name) &&
      s.department.toLowerCase().includes(filter.dept)  // Note: Use s.department if your API uses this field
  );

  const handleChange = (e) => {
    setFilter({
      ...filter,
      [e.target.name]: e.target.value.toLowerCase(),
    });
  };

  return (
    <div className="page-container">
      <div className="sidebar">
        <img
          src="https://upload.wikimedia.org/wikipedia/km/e/ee/Rupp_logo.png"
          alt="Logo"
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
        <h1>Subjects</h1>

        <div className="search-box">
          <input
            type="text"
            name="id"
            placeholder="Search by Subject ID"
            onChange={handleChange}
          />
          <input
            type="text"
            name="name"
            placeholder="Search by Subject Name"
            onChange={handleChange}
          />
          <input
            type="text"
            name="dept"
            placeholder="Search by Department"
            onChange={handleChange}
          />
        </div>

        <div className="subject-table">
          <table id="subjectTable">
            <thead>
              <tr>
                <th>Subject ID</th>
                <th>Subject Name</th>
                <th>Department</th>
                
              </tr>
            </thead>
            <tbody>
              {filteredSubjects.length > 0 ? (
                filteredSubjects.map((subject, index) => (
                  <tr key={index}>
                    <td>{subject.id}</td>
                    <td>{subject.name}</td>
                    <td>{subject.department}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" style={{ textAlign: 'center' }}>No matching subjects found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      <Link href="/admin/subject-management" className="plus-button">
          <i className="fas fa-plus"></i>
        </Link>
    </div>
  );
}
