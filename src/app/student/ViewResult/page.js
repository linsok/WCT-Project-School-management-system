'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import '../../../student_asset/css/sidebar.css';
import '../../../student_asset/css/ViewResult.css';

export default function ViewResultPage() {
  const [subjectnameFilter, setSubjectnameFilter] = useState('');
  const [examtypeFilter, setExamtypeFilter] = useState('');
  const [yearFilter, setYearFilter] = useState('');

  // Original data as array of objects
  const viewresultRecords = [
    { subjectname: 'DM', credits: 4, yearSemester: 'Y2 S2', examtype: 'Final', score: 88, resultDate: '28-July-2025', remark: 'Passed' },
    { subjectname: 'DBDM', credits: 4, yearSemester: 'Y2 S2', examtype: 'Final', score: 99, resultDate: '25-July-2025', remark: 'Passed' },
    { subjectname: 'IML', credits: 4, yearSemester: 'Y2 S2', examtype: 'Midterm', score: 87, resultDate: '25-July-2025', remark: 'Passed' },
    { subjectname: 'PP', credits: 4, yearSemester: 'Y2 S2', examtype: 'Final', score: 45, resultDate: '25-June-2025', remark: 'Failed' },
    { subjectname: 'APDS', credits: 4, yearSemester: 'Y2 S1', examtype: 'Midterm', score: 66, resultDate: '18-June-2025', remark: 'Passed' }
  ];

  // Filter function
  const filteredRecords = viewresultRecords.filter(record => {
    return (
      record.subjectname.toLowerCase().includes(subjectnameFilter.trim().toLowerCase()) &&
      record.examtype.toLowerCase().includes(examtypeFilter.trim().toLowerCase()) &&
      record.yearSemester.toLowerCase().includes(yearFilter.trim().toLowerCase())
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

      {/* Main Content */}
      <div className="main">
        <h1>View Result</h1>

        <div className="search-box">
          <input
            type="text"
            id="subjectnameInput"
            placeholder="Search by Subject Name"
            value={subjectnameFilter}
            onChange={(e) => setSubjectnameFilter(e.target.value)}
          />
          <input
            type="text"
            id="examtypeInput"
            placeholder="Search by Exam Type"
            value={examtypeFilter}
            onChange={(e) => setExamtypeFilter(e.target.value)}
          />
          <input
            type="text"
            id="yearInput"
            placeholder="Search by Year/Semester"
            value={yearFilter}
            onChange={(e) => setYearFilter(e.target.value)}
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
                <th>Remark</th>
              </tr>
            </thead>
            <tbody>
              {filteredRecords.length > 0 ? (
                filteredRecords.map((record, index) => (
                  <tr key={index}>
                    <td>{record.subjectname}</td>
                    <td>{record.credits}</td>
                    <td>{record.yearSemester}</td>
                    <td>{record.examtype}</td>
                    <td>{record.score}</td>
                    <td>{record.resultDate}</td>
                    <td>{record.remark}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center' }}>No records found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
