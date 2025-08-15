'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import '../../../student_asset/css/sidebar.css';  // Assuming you want lowercase sidebar.css as discussed
import '../../../student_asset/css/Dashboard_TotalSubject.css';

export default function DashboardTotalSubjectPage() {
  const [subjectFilter, setSubjectFilter] = useState('');

  const subjects = [
    {
      name: 'Data Structure & Algorithm',
      schedule: 'Mon_7:00 to 11:00',
      credits: 4,
      teacher: 'Dr. Chhoeum Vantha',
      room: 'Stem305',
    },
    {
      name: 'Web and Cloud Technology',
      schedule: 'Sat_7:00 to 11:00',
      credits: 4,
      teacher: 'Mr. Touch Nguonchhay',
      room: 'Stem305',
    },
    {
      name: 'Discret Mathematics',
      schedule: 'Thu_10:00 to 12:00 \nFri_11:00 to 12:00',
      credits: 4,
      teacher: 'Dr. Veng Sotheara',
      room: 'Stem305',
    },
    {
      name: 'Advanced Programming for Data Science',
      schedule: 'Fri_7:00 to 11:00',
      credits: 4,
      teacher: 'Ms. Chea Daly',
      room: 'Stem305',
    },
    {
      name: 'Introduction to Machine Learning',
      schedule: 'Tue_11:00 to 12:00\nThu_7:00 to 10:00',
      credits: 4,
      teacher: 'Mr. Chhim Bunchhun',
      room: 'Stem305',
    },
    {
      name: 'Database Design and Management',
      schedule: 'Tue_7:00 to 11:00',
      credits: 4,
      teacher: 'Dr. Khim Chamroeun',
      room: 'Stem305',
    },
    {
      name: 'Project Practicum',
      schedule: 'Tue_7:00 to 11:00',
      credits: 4,
      teacher: 'Mr. Yue Ratha',
      room: 'Stem305',
    },
  ];

  const filteredSubjects = subjects.filter((subject) =>
    subject.name.toLowerCase().includes(subjectFilter.toLowerCase())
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
          &nbsp;&nbsp;&nbsp;Total Subject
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
                <th>Class Schedule</th>
                <th>Credits</th>
                <th>Teacher Name</th>
                <th>Room</th>
              </tr>
            </thead>
            <tbody>
              {filteredSubjects.length > 0 ? (
                filteredSubjects.map((subject, idx) => (
                  <tr key={idx}>
                    <td>{subject.name}</td>
                    <td style={{ whiteSpace: 'pre-line' }}>{subject.schedule}</td>
                    <td>{subject.credits}</td>
                    <td>{subject.teacher}</td>
                    <td>{subject.room}</td>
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
