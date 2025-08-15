'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import '../../../student_asset/css/sidebar.css';
import '../../../student_asset/css/Dashboard_RecentResultTable.css';

export default function DashboardRecentResultTablePage() {
  const [subjectFilter, setSubjectFilter] = useState('');

  const results = [
    { subjectName: 'DM', credits: 4, yearSemester: 'Y2 S2', examType: 'Final', score: 88, resultDate: '28-July-2025' },
    { subjectName: 'DBDM', credits: 4, yearSemester: 'Y2 S2', examType: 'Final', score: 99, resultDate: '25-July-2025' },
    { subjectName: 'IML', credits: 4, yearSemester: 'Y2 S2', examType: 'Midterm', score: 87, resultDate: '25-July-2025' },
    { subjectName: 'PP', credits: 4, yearSemester: 'Y2 S2', examType: 'Final', score: 66, resultDate: '25-June-2025' },
    { subjectName: 'APDS', credits: 4, yearSemester: 'Y2 S1', examType: 'Midterm', score: 66, resultDate: '18-June-2025' },
  ];

  const filteredResults = results.filter(r =>
    r.subjectName.toLowerCase().includes(subjectFilter.toLowerCase())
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
          &nbsp;&nbsp;&nbsp;Recent Result Table
        </h1>

        <div className="search-box">
          <input
            type="text"
            id="subjectnameInput"
            placeholder="Search by Subject Name"
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value)}
          />
        </div>

        <div className="student-table">
          <table id="studentTable">
            <thead>
              <tr>
                <th>Subject Name</th>
                <th>Credits</th>
                <th>Year/Semester</th>
                <th>Exam Type</th>
                <th>Score</th>
                <th>Result Date</th>
              </tr>
            </thead>
            <tbody>
              {filteredResults.length > 0 ? (
                filteredResults.map((r, i) => (
                  <tr key={i}>
                    <td>{r.subjectName}</td>
                    <td>{r.credits}</td>
                    <td>{r.yearSemester}</td>
                    <td>{r.examType}</td>
                    <td>{r.score}</td>
                    <td>{r.resultDate}</td>
                  </tr>
                ))
              ) : (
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
