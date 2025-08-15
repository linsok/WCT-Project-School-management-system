'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import '../../../admin_asset/css/sidebar.css';
import '../../../admin_asset/css/student-management.css';

export default function StudentManagement() {
  const [students, setStudents] = useState([]);
  const [classes, setClasses] = useState([]);
  const [form, setForm] = useState({
    id: null,
    name: '',
    email: '',
    gender: '',          
    dob: '',
    department: '',
    study_time: '',      
    contact: '',
    class_id: '',
    generation: '',      
  });

  const [filters, setFilters] = useState({
    department: '',
    class_id: '',
    generation: ''
  });

  useEffect(() => {
    fetchStudents();
    fetchClasses();
  }, []);

  // --- Fetch students from Strapi ---
  const fetchStudents = async () => {
    try {
      const res = await fetch('http://localhost:1337/api/students?populate=*');
      const json = await res.json();
      // map attributes from Strapi
      const studentsData = json.data.map(item => ({
        id: item.id,
        ...item.attributes,
        class_name: item.attributes.class?.data?.attributes?.name || ''
      }));
      setStudents(studentsData);
    } catch (err) {
      console.error('Error fetching students:', err);
    }
  };

  // --- Fetch classes from Strapi ---
  const fetchClasses = async () => {
    try {
      const res = await fetch('http://localhost:1337/api/classes');
      const json = await res.json();
      const classesData = json.data.map(item => ({
        id: item.id,
        ...item.attributes
      }));
      setClasses(classesData);
    } catch (err) {
      console.error('Error fetching classes:', err);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleEdit = (student) => {
    setForm({
      id: student.id,
      name: student.name,
      email: student.email,
      gender: student.gender,
      dob: student.dob,
      department: student.department_name || student.department,
      study_time: student.study_time,
      contact: student.contact,
      class_id: student.class_id,
      generation: student.generation || '1'
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // NOTE: Add POST/PUT logic here using Strapi endpoints if needed
    alert('Submit logic not implemented yet.');
  };

  // === FILTER LOGIC ===
  const filteredStudents = Array.isArray(students) ? students.filter((s) => {
    const studentDept = (s.department_name || s.department || '').toLowerCase().trim();
    const studentClass = s.class_id != null ? s.class_id.toString() : '';
    const studentGen = s.generation != null ? s.generation.toString() : '';

    const filterDept = (filters.department || '').toLowerCase().trim();
    const filterClass = filters.class_id || '';
    const filterGen = filters.generation || '';

    return (
      (filterDept === '' || studentDept === filterDept) &&
      (filterClass === '' || studentClass === filterClass) &&
      (filterGen === '' || studentGen === filterGen)
    );
  }) : [];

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
          onClick={() => window.location.href = "/login"}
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
          Student Management
        </h1>

        {/* Register / Edit Form */}
        <div className="form-section">
          <h2>{form.id ? 'Edit Student' : 'Register New Student'}</h2>
          <form id="studentForm" onSubmit={handleSubmit}>
            <input type="text" name="name" placeholder="Full Name" value={form.name} onChange={handleChange} required />
            <select name="gender" value={form.gender} onChange={handleChange} required>
              <option value="">Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
            <input type="date" name="dob" value={form.dob} onChange={handleChange} required />
            <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
            <input type="text" name="department" placeholder="Department" value={form.department} onChange={handleChange} required />
            <select name="generation" value={form.generation} onChange={handleChange} required>
              <option value="">Generation</option>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
            </select>
            <select name="study_time" value={form.study_time} onChange={handleChange} required>
              <option value="">Study Time</option>
              <option value="Morning">Morning</option>
              <option value="Afternoon">Afternoon</option>
              <option value="Night">Night</option>
            </select>
            <input type="text" name="contact" placeholder="Phone Number" value={form.contact} onChange={handleChange} required />
            <select name="class_id" value={form.class_id} onChange={handleChange} required>
              <option value="">Select Class Number</option>
              {classes.map(cls => (
                <option key={cls.id} value={cls.id}>{cls.name}</option>
              ))}
            </select>
            <button type="submit">{form.id ? 'Save Changes' : 'Add Student'}</button>
          </form>
        </div>

        {/* Filters */}
        <div className="filter-section">
          <h2>Search / Filter Students</h2>

          <select name="department" value={filters.department} onChange={handleFilterChange}>
            <option value="">All Departments</option>
            {[...new Set(students.map(s => s.department_name || s.department))].map(dep => (
              <option key={dep} value={dep}>{dep}</option>
            ))}
          </select>

          <select name="class_id" value={filters.class_id} onChange={handleFilterChange}>
            <option value="">All Classes</option>
            {classes.map(cls => (
              <option key={cls.id} value={cls.id}>{cls.name}</option>
            ))}
          </select>

          <select name="generation" value={filters.generation} onChange={handleFilterChange}>
            <option value="">All Generations</option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
          </select>
        </div>

        {/* Student List */}
        <div className="table-section">
          <h2>Student List</h2>
          <table>
            <thead>
              <tr>
                <th>Full Name</th>
                <th>Gender</th>
                <th>DOB</th>
                <th>Study Time</th>
                <th>Department</th>
                <th>Room Number(Class)</th>
                <th>Generation</th>
                <th>Email</th>
                <th>Contact</th>
                <th>Edit</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((s) => (
                <tr key={s.id}>
                  <td>{s.name}</td>
                  <td>{s.gender}</td>
                  <td>{new Date(s.dob).toLocaleDateString()}</td>
                  <td>{s.study_time}</td>
                  <td>{s.department_name || s.department}</td>
                  <td>{s.class_name}</td>
                  <td>{s.generation || '1'}</td>
                  <td>{s.email}</td>
                  <td>{s.contact}</td>
                  <td>
                    <button onClick={() => handleEdit(s)}>Edit</button>
                  </td>
                </tr>
              ))}
              {filteredStudents.length === 0 && (
                <tr>
                  <td colSpan="10" style={{ textAlign: 'center' }}>No students found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
