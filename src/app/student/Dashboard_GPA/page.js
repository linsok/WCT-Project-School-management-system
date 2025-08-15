'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import '../../../student_asset/css/sidebar.css';
import '../../../student_asset/css/Dashboard_GPA.css';

export default function DashboardGpaPage() {
  // State for the three filters
  const [semesterFilter, setSemesterFilter] = useState('');
  const [yearFilter, setYearFilter] = useState('');
  const [academicYearFilter, setAcademicYearFilter] = useState('');

  // Original data as array of objects
  const gpaRecords = [
    { semester: '2', year: '2', academicYear: '2024-2025', gpa: '-', status: 'Active' },
    { semester: '1', year: '2', academicYear: '2024-2025', gpa: '3.4', status: 'Completed' },
    { semester: '2', year: '1', academicYear: '2023-2024', gpa: '3.5', status: 'Completed' },
    { semester: '1', year: '1', academicYear: '2023-2024', gpa: '4.0', status: 'Completed' },
  ];

  // Filter function
  const filteredRecords = gpaRecords.filter(record => {
    return (
      record.semester.includes(semesterFilter.trim()) &&
      record.year.includes(yearFilter.trim()) &&
      record.academicYear.toLowerCase().includes(academicYearFilter.trim().toLowerCase())
    );
  });

  return (
    <div className="container">
      {/* Sidebar */}
      <div className="sidebar">
        <Image
          src="https://upload.wikimedia.org/wikipedia/km/e/ee/Rupp_logo.png"
          alt="Logo"
          width={150}
          height={50}
          className="logo"
        />
        <h2>Royal University</h2>
        <a href="/student/Dashboard"><i className="fas fa-tachometer-alt"></i> Dashboard</a>
        <a href="/student//Profile"><i className="far fa-user-circle"></i> Profile</a>
        <a href="/student//ViewResult"><i className="far fa-file-alt"></i> View Result</a>
        <a href="/student//AcademicHistory"><i className="fas fa-graduation-cap"></i> Academic History</a>
        <a href="/student//ClassSchedule"><i className="far fa-calendar-alt"></i> Class Schedule</a>
        <a href="/student//Setting"><i className="fas fa-cog"></i> Setting</a>
        <a href="/student//logout" className="logout-btn">
          <i className="fas fa-user-circle"></i> Log Out
        </a>
      </div>

      {/* Main content */}
      <div className="main">
        <h1>
          <Link href="/Dashboard" style={{ textDecoration: "none", color: "inherit" }}>
            <i className="fas fa-arrow-left"></i>
          </Link>
          &nbsp;&nbsp;&nbsp;GPA
        </h1>

        <div className="search-box">
          <input
            type="text"
            id="semesterInput"
            placeholder="Search by Semester"
            value={semesterFilter}
            onChange={(e) => setSemesterFilter(e.target.value)}
          />
          <input
            type="text"
            id="yearInput"
            placeholder="Search by Year"
            value={yearFilter}
            onChange={(e) => setYearFilter(e.target.value)}
          />
          <input
            type="text"
            id="academicyearInput"
            placeholder="Search by Academic Year"
            value={academicYearFilter}
            onChange={(e) => setAcademicYearFilter(e.target.value)}
          />
        </div>

        <div className="student-table">
          <table id="studentTable">
            <thead>
              <tr>
                <th>Semester</th>
                <th>Year</th>
                <th>Academic Year</th>
                <th>GPA</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredRecords.length > 0 ? (
                filteredRecords.map((record, index) => (
                  <tr key={index}>
                    <td>{record.semester}</td>
                    <td>{record.year}</td>
                    <td>{record.academicYear}</td>
                    <td>{record.gpa}</td>
                    <td>{record.status}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} style={{ textAlign: 'center' }}>
                    No records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
