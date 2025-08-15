'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import '@admin_asset/css/sidebar.css';
import '@admin_asset/css/teacher-management.css';

export default function TeacherManagementPage() {
  const [teachers, setTeachers] = useState([]);
  const [editingId, setEditingId] = useState(null); // NEW
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    class_name: '',
    gender: 'Male',
    dob: '',
    study_time: 'Morning',
    department: '',
    contact: ''
  });

  // Filter states
  const [filterName, setFilterName] = useState('');
  const [filterDept, setFilterDept] = useState('');
  const [filterClass, setFilterClass] = useState('');

  useEffect(() => {
    fetchTeachers();
  }, []);

  const fetchTeachers = async () => {
    const res = await fetch('/api/teachers');
    const data = await res.json();
    setTeachers(Array.isArray(data) ? data : []);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const method = editingId ? 'PUT' : 'POST';
    const url = editingId ? `/api/teachers/${editingId}` : '/api/teachers';

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });

    if (res.ok) {
      alert(editingId ? 'Teacher updated!' : 'Teacher added!');
      setForm({
        name: '',
        email: '',
        subject: '',
        class_name: '',
        gender: 'Male',
        dob: '',
        study_time: 'Morning',
        department: '',
        contact: ''
      });
      setEditingId(null);
      fetchTeachers();
    } else {
      const err = await res.json();
      alert('Error: ' + err.message);
    }
  };

  const handleEdit = (teacher) => {
    setForm({
      name: teacher.name,
      email: teacher.email,
      subject: teacher.subject,
      class_name: teacher.class_name,
      gender: teacher.gender,
      dob: teacher.dob.split('T')[0],
      study_time: teacher.study_time,
      department: teacher.department,
      contact: teacher.contact
    });
    setEditingId(teacher.id);
  };

  // Filtered teachers
  const filteredTeachers = teachers.filter(teacher =>
    (filterName ? teacher.name.toLowerCase().includes(filterName.toLowerCase()) : true) &&
    (filterDept ? teacher.department.toLowerCase().includes(filterDept.toLowerCase()) : true) &&
    (filterClass ? teacher.class_name.toLowerCase().includes(filterClass.toLowerCase()) : true)
  );

  return (
    <div className="page-container">
      <div className="sidebar">
        <img src="https://upload.wikimedia.org/wikipedia/km/e/ee/Rupp_logo.png" alt="Logo" className="logo" />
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

      <div className="main">
        <h1>
          <Link href="/admin/academic-management" style={{ textDecoration: 'none', color: 'inherit' }}>
            <i className="fas fa-arrow-left"></i>
          </Link>
          Teacher Management
        </h1>

        {/* Form Section */}
        <div className="form-section">
          <h2>{editingId ? 'Edit Teacher' : 'Add Teacher'}</h2>
          <form id="teacherForm" onSubmit={handleSubmit}>
            <input type="text" id="name" placeholder="Full Name" value={form.name} onChange={handleChange} required />
            <input type="email" id="email" placeholder="Email" value={form.email} onChange={handleChange} required />
            <input type="text" id="subject" placeholder="Subject" value={form.subject} onChange={handleChange} required />
            <input type="text" id="class_name" placeholder="Class" value={form.class_name} onChange={handleChange} required />
            <select id="gender" value={form.gender} onChange={handleChange} required>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
            <input type="date" id="dob" value={form.dob} onChange={handleChange} required />
            <select id="study_time" value={form.study_time} onChange={handleChange} required>
              <option value="Morning">Morning</option>
              <option value="Afternoon">Afternoon</option>
              <option value="Night">Night</option>
            </select>
            <input type="text" id="department" placeholder="Department" value={form.department} onChange={handleChange} required />
            <input type="text" id="contact" placeholder="Contact" value={form.contact} onChange={handleChange} required />
            <button type="submit">{editingId ? 'Update' : 'Save'}</button>
          </form>
        </div>

        {/* Filter Section */}
        <div className="filter-section">
          <h3>Filter Teachers</h3>
          <input
            type="text"
            placeholder="Filter by Name"
            value={filterName}
            onChange={(e) => setFilterName(e.target.value)}
          />
          <input
            type="text"
            placeholder="Filter by Department"
            value={filterDept}
            onChange={(e) => setFilterDept(e.target.value)}
          />
          <input
            type="text"
            placeholder="Filter by Class"
            value={filterClass}
            onChange={(e) => setFilterClass(e.target.value)}
          />
        </div>

        {/* Table Section */}
        <div className="table-section">
          <h2>Teacher List</h2>
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Gender</th>
                <th>DOB</th>
                <th>Subject</th>
                <th>Time</th>
                <th>Class</th>
                <th>Department</th>
                <th>Email</th>
                <th>Contact</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredTeachers.length > 0 ? (
                filteredTeachers.map((teacher, index) => (
                  <tr key={index}>
                    <td>{teacher.name}</td>
                    <td>{teacher.gender}</td>
                    <td>{new Date(teacher.dob).toLocaleDateString()}</td>
                    <td>{teacher.subject}</td>
                    <td>{teacher.study_time}</td>
                    <td>{teacher.class_name}</td>
                    <td>{teacher.department}</td>
                    <td>{teacher.email}</td>
                    <td>{teacher.contact}</td>
                    <td>
                      <button className="action-btn" onClick={() => handleEdit(teacher)}>Edit</button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="10" style={{ textAlign: 'center' }}>No teacher data</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
