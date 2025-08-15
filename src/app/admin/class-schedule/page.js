"use client";

import "../../../admin_asset/css/class-schedule.css";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import axios from "axios";

export default function ClassSchedulePage() {
  const [schedules, setSchedules] = useState([]);
  const [departments, setDepartments] = useState([]);

  const generations = [1, 2, 3];
  const academicYears = ["2023-2024", "2024-2025", "2025-2026"];

  const [formData, setFormData] = useState({
    className: "",
    subject: "",
    teacher: "",
    day: "",
    period: "",
    department: "",
    generation: "",
    academicYear: "",
  });

  // Filter states
  const [filterDept, setFilterDept] = useState("");
  const [filterTeacher, setFilterTeacher] = useState("");

  useEffect(() => {
    fetchDepartments();
    fetchSchedules();
  }, []);

  const fetchDepartments = async () => {
    try {
      const res = await axios.get("/api/departments");
      setDepartments(res.data);
    } catch (error) {
      console.error("Error fetching departments", error);
    }
  };

  const fetchSchedules = async () => {
    try {
      const res = await axios.get("/api/schedule");
      setSchedules(res.data);
    } catch (error) {
      console.error("Error fetching schedules", error);
    }
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("/api/schedule", formData);
      fetchSchedules();
      setFormData({
        className: "",
        subject: "",
        teacher: "",
        day: "",
        period: "",
        department: "",
        generation: "",
        academicYear: "",
      });
    } catch (error) {
      console.error("Error adding schedule", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete("/api/schedule", { data: { id } });
      fetchSchedules();
    } catch (error) {
      console.error("Error deleting schedule", error);
    }
  };

  // Map dept id to name for display
  const deptMap = {};
  departments.forEach(d => { deptMap[d.id] = d.name; });

  return (
    <div className="page-wrapper">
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

      {/* Main */}
      <div className="main">
        <h1>
          <Link href="/admin/academic-management" style={{ textDecoration: "none", color: "inherit" }}>
            <i className="fas fa-arrow-left"></i>
          </Link>{" "}
          Class Schedule Management
        </h1>

        {/* Form */}
        <div className="form-section">
          <h2>Add Schedule Entry</h2>
          <form id="scheduleForm" onSubmit={handleSubmit}>

            <select
              id="department"
              value={formData.department}
              onChange={handleChange}
              required
            >
              <option value="">Select Department</option>
              {departments.map(dep => (
                <option key={dep.id} value={dep.id}>{dep.name}</option>
              ))}
            </select>

            <select
              id="generation"
              value={formData.generation}
              onChange={handleChange}
              required
              disabled={!formData.department}
            >
              <option value="">Select Generation</option>
              {generations.map(gen => (
                <option key={gen} value={gen}>{gen}</option>
              ))}
            </select>

            <select
              id="academicYear"
              value={formData.academicYear}
              onChange={handleChange}
              required
            >
              <option value="">Select Academic Year</option>
              {academicYears.map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>

            <input
              type="text"
              id="className"
              placeholder="Class"
              required
              value={formData.className}
              onChange={handleChange}
            />
            <input
              type="text"
              id="subject"
              placeholder="Subject"
              required
              value={formData.subject}
              onChange={handleChange}
            />
            <input
              type="text"
              id="teacher"
              placeholder="Teacher Name"
              required
              value={formData.teacher}
              onChange={handleChange}
            />
            <input
              type="text"
              id="day"
              placeholder="Day"
              required
              value={formData.day}
              onChange={handleChange}
            />
            <input
              type="text"
              id="period"
              placeholder="Period"
              required
              value={formData.period}
              onChange={handleChange}
            />

            <button type="submit">Add Schedule</button>
          </form>
        </div>

        {/* Filter */}
        <div className="filter-section">
          <h3>Filter Schedules</h3>
          <select
            value={filterDept}
            onChange={(e) => setFilterDept(e.target.value)}
          >
            <option value="">All Departments</option>
            {departments.map(dep => (
              <option key={dep.id} value={dep.id}>{dep.name}</option>
            ))}
          </select>

          <input
            type="text"
            placeholder="Filter by Teacher"
            value={filterTeacher}
            onChange={(e) => setFilterTeacher(e.target.value)}
          />
        </div>

        {/* Table */}
        <div className="table-section">
          <h2>Class Schedule</h2>
          <table>
            <thead>
              <tr>
                <th>Department</th>
                <th>Generation</th>
                <th>Academic Year</th>
                <th>Class</th>
                <th>Subject</th>
                <th>Teacher</th>
                <th>Day</th>
                <th>Period</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody id="scheduleTable">
              {(schedules
                .filter(sch => 
                  (filterDept ? sch.department.toString() === filterDept : true) &&
                  (filterTeacher ? sch.teacher.toLowerCase().includes(filterTeacher.toLowerCase()) : true)
                )
              ).length === 0 ? (
                <tr><td colSpan="9" style={{ textAlign: "center" }}>No schedules found</td></tr>
              ) : (
                schedules
                  .filter(sch => 
                    (filterDept ? sch.department.toString() === filterDept : true) &&
                    (filterTeacher ? sch.teacher.toLowerCase().includes(filterTeacher.toLowerCase()) : true)
                  )
                  .map(schedule => (
                    <tr key={schedule.id}>
                      <td>{deptMap[schedule.department] || "Unknown"}</td>
                      <td>{schedule.generation}</td>
                      <td>{schedule.academic_year}</td>
                      <td>{schedule.class_name}</td>
                      <td>{schedule.subject}</td>
                      <td>{schedule.teacher}</td>
                      <td>{schedule.day}</td>
                      <td>{schedule.period}</td>
                      <td>
                        <button onClick={() => handleDelete(schedule.id)}>Delete</button>
                      </td>
                    </tr>
                  ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
