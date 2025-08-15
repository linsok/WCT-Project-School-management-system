'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import '../../../student_asset/css/sidebar.css';
import '../../../student_asset/css/ClassSchedule.css';

export default function ClassSchedulePage() {
  useEffect(() => {
    const times = [
      "7:00 - 8:00",
      "8:00 - 9:00",
      "9:00 - 10:00",
      "10:00 - 11:00",
      "11:00 - 12:00"
    ];

    const schedule = {
      Monday: {
        "7:00 - 11:00": "DBDM (4 hrs)<br>(Lecture 2 hrs, Lab 2 hrs)<br>Dr. Khim Chamroeun"
      },
      Tuesday: {
        "7:00 - 11:00": "DSA II (4 hrs)<br>(Lecture 2 hrs, Lab 2 hrs)<br>Dr. Chhoeum Vantha",
        "11:00 - 12:00": "IML Lab<br>Mr. Chhim Bunchhun"
      },
      Wednesday: {
        "7:00 - 11:00": "PP Lab (4 hrs)<br>Mr. Yeu Ratha"
      },
      Thursday: {
        "7:00 - 10:00": "IML (3 hrs)<br>(Lecture 2 hrs, Lab 1 hr)<br>Mr. Chhim Bunchhun",
        "10:00 - 12:00": "DM (2 hrs Lecture)<br>Dr. Veng Sotheara",
      },
      Friday: {
        "7:00 - 11:00": "APDS (4 hrs)<br>(Lecture 2 hrs, Lab 2 hrs)<br>Ms. Chea Daly",
        "11:00 - 12:00": "DM (1 hr Lecture)<br>Dr. Veng Sotheara"
      },
      Saturday: {
        "7:00 - 11:00": "WCT I (4 hrs)<br>(Lecture 2 hrs, Lab 2 hrs)<br>Mr. Touch Nguonchhay"
      }
    };

    const tbody = document.querySelector("#scheduleTable tbody");
    if (!tbody) return;

    const skipCells = {};

function countRowsSpanned(start, end) {
  let count = 0;
  let startFound = false;
  for (let t of times) {
    const [tStart, tEnd] = t.split(" - ");
    if (tStart === start) startFound = true;
    if (startFound) {
      count++;
      if (tEnd === end) break;
    }
  }
  return count;
}

    tbody.innerHTML = '';

    times.forEach((timeSlot, rowIndex) => {
      const row = document.createElement("tr");

      const timeCell = document.createElement("td");
      timeCell.textContent = timeSlot;
      row.appendChild(timeCell);

      const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

      days.forEach(day => {
        if (skipCells[`${day}-${rowIndex}`]) return;

        let cellContent = "";
        let rowspan = 1;

        const entries = schedule[day] || {};

        for (const [range, content] of Object.entries(entries)) {
          const [rangeStart, rangeEnd] = range.split(" - ");

          if (timeSlot.startsWith(rangeStart)) {
            rowspan = countRowsSpanned(rangeStart, rangeEnd);
            cellContent = content;

            for (let i = 1; i < rowspan; i++) {
              skipCells[`${day}-${rowIndex + i}`] = true;
            }
            break;
          }
        }

        const cell = document.createElement("td");
        if (cellContent) {
          cell.innerHTML = cellContent;
          if (rowspan > 1) {
            cell.rowSpan = rowspan;
          }
        } else {
          cell.classList.add("empty");
        }
        row.appendChild(cell);
      });

      tbody.appendChild(row);
    });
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

      <div className="main-content">
        <h1>Class Schedule</h1>
        <table id="scheduleTable">
          <thead>
            <tr>
              <th>Time</th>
              <th>Monday</th>
              <th>Tuesday</th>
              <th>Wednesday</th>
              <th>Thursday</th>
              <th>Friday</th>
              <th>Saturday</th>
            </tr>
          </thead>
          <tbody>
            {/* JS will insert rows here dynamically */}
          </tbody>
        </table>

        <div className="subject-list">
          <ol>
            <li>Data Structure & Algorithm (DSA) II</li>
            <li>Web and Cloud Technology I (WCT I)</li>
            <li>Discrete Mathematics (DM)</li>
            <li>Advanced Programming for Data Science (APDS)</li>
            <li>Introduction to Machine Learning (IML)</li>
            <li>Database Design and Management (DBDM)</li>
            <li>Project Practicum (PP)</li>
          </ol>
        </div>  
      </div>
    </div>
  );
}
