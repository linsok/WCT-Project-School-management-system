'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import '../../../student_asset/css/sidebar.css';
import "../../../student_asset/css/AcademicHistory.css";


export default function AcademicHistoryPage() {
  useEffect(() => {
    const filterStudents = () => {
      const input = document.getElementById("YearInput");
      const filter = input.value.toUpperCase();
      const table = document.getElementById("studentTable");
      const trs = table.getElementsByTagName("tr");

      for (let i = 1; i < trs.length; i++) {
        const tds = trs[i].getElementsByTagName("td");
        let match = false;
        for (let j = 0; j < 2; j++) {
          if (tds[j] && tds[j].innerText.toUpperCase().indexOf(filter) > -1) {
            match = true;
          }
        }
        trs[i].style.display = match ? "" : "none";
      }
    };

    document.getElementById("YearInput").addEventListener("keyup", filterStudents);

    return () => {
      document.getElementById("YearInput")?.removeEventListener("keyup", filterStudents);
    };
  }, []);

  return (
    <div className="container">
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
          <i className="fas fa-user-circle"></i>
          Log Out
        </a>
      </div>

      <div className="main">
        <h1>Academic History</h1>

        <div className="search-box">
          <input type="text" id="YearInput" placeholder="Search by Year or Semester" />
        </div>

        <div className="student-table">
          <table id="studentTable">
            <thead>
              <tr>
                <th>Academic History</th>
                <th>Year/Semester</th>
                <th>Semester GPA</th>
                <th>Cumalative GPA</th>
                <th>Status</th>
                <th>View Details</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>2024-2025</td>
                <td>Y3 S1</td>
                <td>3.5</td>
                <td>-</td>
                <td>Paseed</td>
                <td><a href="/ViewResult">View</a></td>
              </tr>
              <tr>
                <td>2024-2025</td>
                <td>Y2 S2</td>
                <td>3.5</td>
                <td>4.0</td>
                <td>Paseed</td>
                <td><a href="/ViewResult">View</a></td>
              </tr>
              <tr>
                <td>2025-2026</td>
                <td>Y2 S1</td>
                <td>3.5</td>
                <td>-</td>
                <td>Paseed</td>
                <td><a href="/ViewResult">View</a></td>
              </tr>
              <tr>
                <td>2024-2025</td>
                <td>Y1 S1</td>
                <td>1.5</td>
                <td>-</td>
                <td>Fialed</td>
                <td><a href="/ViewResult">View</a></td>
              </tr>
              <tr>
                <td>2024-2025</td>
                <td>Y1 S2</td>
                <td>3.5</td>
                <td>4.0</td>
                <td>Paseed</td>
                <td><a href="/ViewResult">View</a></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
