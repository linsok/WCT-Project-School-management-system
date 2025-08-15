'use client';
import React, { useEffect, useState } from 'react';  // add useState
import Link from 'next/link';
import '@admin_asset/css/sidebar.css';
import '@admin_asset/css/teachers.css';

export default function TeachersPage() {
  const [teachers, setTeachers] = useState([]);

  useEffect(() => {
    // Fetch teachers from your API
    async function fetchTeachers() {
      try {
        const res = await fetch('/api/teachers');  // Your API endpoint
        if (!res.ok) throw new Error('Failed to fetch');
        const data = await res.json();
        setTeachers(data);
      } catch (error) {
        console.error('Error loading teachers:', error);
      }
    }
    fetchTeachers();

    // Your existing filter logic (unchanged)
    const filterTeachers = () => {
      const idInput = document.getElementById('idInput').value.toLowerCase();
      const nameInput = document.getElementById('nameInput').value.toLowerCase();
      const deptInput = document.getElementById('deptInput').value.toLowerCase();
      const subjectInput = document.getElementById('subjectInput').value.toLowerCase();

      const rows = document.querySelectorAll('#teacherTable tbody tr');
      rows.forEach((row) => {
        const [name, id, dept, subject] = row.querySelectorAll('td');
        const visible =
          name.textContent.toLowerCase().includes(nameInput) &&
          id.textContent.toLowerCase().includes(idInput) &&
          dept.textContent.toLowerCase().includes(deptInput) &&
          subject.textContent.toLowerCase().includes(subjectInput);
        row.style.display = visible ? '' : 'none';
      });
    };

    document.getElementById('idInput').addEventListener('keyup', filterTeachers);
    document.getElementById('nameInput').addEventListener('keyup', filterTeachers);
    document.getElementById('deptInput').addEventListener('keyup', filterTeachers);
    document.getElementById('subjectInput').addEventListener('keyup', filterTeachers);

   return () => {
  const idInput = document.getElementById('idInput');
  const nameInput = document.getElementById('nameInput');
  const deptInput = document.getElementById('deptInput');
  const subjectInput = document.getElementById('subjectInput');

  if (idInput) idInput.removeEventListener('keyup', filterTeachers);
  if (nameInput) nameInput.removeEventListener('keyup', filterTeachers);
  if (deptInput) deptInput.removeEventListener('keyup', filterTeachers);
  if (subjectInput) subjectInput.removeEventListener('keyup', filterTeachers);
};

  }, []);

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
        <h1>Teachers</h1>

        <div className="search-box">
          <input type="text" id="idInput" placeholder="Search by ID" />
          <input type="text" id="nameInput" placeholder="Search by Name" />
          <input type="text" id="deptInput" placeholder="Search by Department" />
          <input type="text" id="subjectInput" placeholder="Search by Subject" />
        </div>

        <div className="teacher-table">
          <table id="teacherTable">
            <thead>
              <tr>
                <th>Full Name</th>
                <th>Teacher ID</th>
                <th>Department</th>
                <th>Subject</th>
                <th>Email</th>
              </tr>
            </thead>
            <tbody>
  {teachers.length === 0 ? (
    <tr><td colSpan="5" style={{ textAlign: 'center' }}>Loading teachers...</td></tr>
  ) : (
    <>
      {teachers.map((teacher) => (
        <tr key={teacher.id}>
          <td>{teacher.name ?? ''}</td>
          <td>{`T${String(teacher.id).padStart(3, '0')}`}</td>
          <td>{teacher.department ?? ''}</td>
          <td>{teacher.subject ?? ''}</td>
          <td>{teacher.email ?? ''}</td>
        </tr>
      ))}
    </>
  )}
</tbody>

          </table>
        </div>
      </div>
      <Link href="/admin/teacher-management" className="plus-button">
          <i className="fas fa-plus"></i>
        </Link>
    </div>
  );
}
