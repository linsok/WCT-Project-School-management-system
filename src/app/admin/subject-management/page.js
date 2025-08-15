'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import '@admin_asset/css/sidebar.css';
import '@admin_asset/css/subject-management.css';

export default function SubjectManagementPage() {
  const [subjects, setSubjects] = useState([]);
  const [formData, setFormData] = useState({
    subjectName: '',
    subjectCode: '',
    gradeLevel: '',
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch subjects from backend API on mount
  useEffect(() => {
    async function fetchSubjects() {
      try {
        const res = await fetch('/api/subjects'); // Adjust to your API endpoint
        if (!res.ok) throw new Error('Failed to fetch subjects');
        const data = await res.json();
        setSubjects(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchSubjects();
  }, []);

  // Handle form input changes
  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  // Handle form submission to add subject
  const handleSubmit = async (e) => {
    e.preventDefault();
    // Basic validation
    if (!formData.subjectName || !formData.subjectCode || !formData.gradeLevel) return;

    try {
      const res = await fetch('/api/subjects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.subjectName,
          code: formData.subjectCode,
          class: formData.gradeLevel,
        }),
      });
      if (!res.ok) throw new Error('Failed to add subject');
      const newSubject = await res.json();

      // Update the table with the new subject
      setSubjects((prev) => [...prev, newSubject]);

      // Clear form
      setFormData({ subjectName: '', subjectCode: '', gradeLevel: '' });
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <>
      <head>
        <title>Subject Management</title>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        />
        <link rel="stylesheet" href="/asset/css/sidebar.css" />
        <link rel="stylesheet" href="/asset/css/subject-management.css" />
      </head>

      <body>
        <div className="sidebar">
          <img
            src="https://upload.wikimedia.org/wikipedia/km/e/ee/Rupp_logo.png"
            alt="Logo"
            className="logo"
          />
          <h2>Admin Panel</h2>
          <a href="/admin/dashboard">
            <i className="fas fa-tachometer-alt"></i> Dashboard
          </a>
          <a href="/students">
            <i className="fas fa-user-graduate"></i> Students
          </a>
          <a href="/teachers">
            <i className="fas fa-chalkboard-teacher"></i> Teachers
          </a>
          <a href="/subjects">
            <i className="fas fa-book"></i> Subjects
          </a>
          <a href="/academic-management">
            <i className="fas fa-cog"></i> Academic Management
          </a>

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
            <a href="/admin/academic-management" style={{ textDecoration: 'none', color: 'inherit' }}>
              <i className="fas fa-arrow-left"></i>
            </a>{' '}
            Subject Management
          </h1>

          <div className="form-section">
            <h2>Add Subject</h2>
            <form id="subjectForm" onSubmit={handleSubmit}>
              <input
                type="text"
                id="subjectName"
                placeholder="Subject Name (e.g. Math)"
                value={formData.subjectName}
                onChange={handleInputChange}
                required
              />
              <input
                type="text"
                id="subjectCode"
                placeholder="Subject Code (e.g. MATH101)"
                value={formData.subjectCode}
                onChange={handleInputChange}
                required
              />
              <input
                type="text"
                id="gradeLevel"
                placeholder="Grade/Class (e.g. Grade 10)"
                value={formData.gradeLevel}
                onChange={handleInputChange}
                required
              />
              <button type="submit">Add Subject</button>
            </form>
          </div>

          <div className="table-section">
            <h2>Subject List</h2>
            {loading ? (
              <p>Loading subjects...</p>
            ) : error ? (
              <p style={{ color: 'red' }}>Error: {error}</p>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Code</th>
                    <th>Class</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody id="subjectTable">
                  {subjects.length === 0 ? (
                    <tr>
                      <td colSpan="4" style={{ textAlign: 'center' }}>
                        No subjects found.
                      </td>
                    </tr>
                  ) : (
                    subjects.map((subj) => (
                      <tr key={subj.id}>
                        <td>{subj.name}</td>
                        <td>{subj.code ?? '-'}</td>
                        <td>{subj.class ?? '-'}</td>
                        <td>
                          {/* Actions like Edit/Delete can be added here */}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </body>
    </>
  );
}
