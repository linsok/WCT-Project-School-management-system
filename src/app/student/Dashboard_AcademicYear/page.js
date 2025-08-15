'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import '../../../student_asset/css/sidebar.css';
import '../../../student_asset/css/Dashboard_AcademicYear.css';

export default function DashboardAcademicYearPage() {
  const [filterText, setFilterText] = useState('');

  // Original data from your table
  const academicYears = [
    { yearRange: '2026-2027', year: 4, semester: 2, startDate: '1-July-2026', endDate: '28-jan-2027', status: 'Upcoming' },
    { yearRange: '2026-2027', year: 4, semester: 1, startDate: '14-Feb-2026', endDate: '31-May-2026', status: 'Upcoming' },
    { yearRange: '2025-2026', year: 3, semester: 2, startDate: '1-July-2025', endDate: '28-jan-2026', status: 'Upcoming' },
    { yearRange: '2025-2026', year: 3, semester: 1, startDate: '14-Feb-2025', endDate: '31-May-2025', status: 'Upcoming' },
    { yearRange: '2024-2025', year: 2, semester: 2, startDate: '1-July-2024', endDate: '28-jan-2025', status: 'Ongoing' },
    { yearRange: '2024-2025', year: 2, semester: 1, startDate: '14-Feb-2024', endDate: '31-May-2024', status: 'Completed' },
    { yearRange: '2023-2024', year: 1, semester: 2, startDate: '1-July-2023', endDate: '28-jan-2024', status: 'Completed' },
    { yearRange: '2023-2024', year: 1, semester: 1, startDate: '14-Feb-2023', endDate: '31-May-2023', status: 'Completed' },
  ];

  // Filter function: case-insensitive contains check on yearRange field
  const filteredYears = academicYears.filter(item =>
    item.yearRange.toLowerCase().includes(filterText.toLowerCase())
  );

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
          &nbsp;&nbsp;&nbsp;Academic Year
        </h1>


        <div className="search-box">
          <input
            type="text"
            id="academicyearInput"
            placeholder="Search by Academic Year"
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
          />
        </div>

        <div className="student-table">
          <table id="studentTable">
            <thead>
              <tr>
                <th>Academic Year</th>
                <th>Year</th>
                <th>Semester</th>
                <th>Start Date</th>
                <th>End Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredYears.map((item, index) => (
                <tr key={index}>
                  <td>{item.yearRange}</td>
                  <td>{item.year}</td>
                  <td>{item.semester}</td>
                  <td>{item.startDate}</td>
                  <td>{item.endDate}</td>
                  <td>{item.status}</td>
                </tr>
              ))}
              {filteredYears.length === 0 && (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center' }}>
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
