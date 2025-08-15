"use client";

import "../../../admin_asset/css/dashboard.css";
import { useState, useEffect } from "react";
import { Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

// Data constants (same as your JS)
const barColors = {
  DSE: ["#4CAF50", "#81C784", "#388E3C"],
  ITE: ["#2196F3", "#64B5F6", "#1976D2"],
  KH: ["#FF9800", "#FFB74D", "#EF6C00", "#F57C00", "#FFA726", "#FB8C00"],
  MATH: ["#9C27B0", "#BA68C8", "#7B1FA2", "#CE93D8", "#8E24AA", "#6A1B9A", "#AB47BC", "#B39DDB"],
  PHYS: ["#F44336", "#E57373", "#D32F2F", "#EF5350", "#C62828", "#FF8A65", "#E53935"],
  BIO: ["#00BCD4", "#4DD0E1", "#00ACC1", "#26C6DA", "#0097A7"],
};

const genList = (n) => Array.from({ length: n }, (_, i) => `G${i + 1}`);

const departments = {
  DSE: { name: "Data Science and Engineering", students: 83, subjects: 5, teachers: 7, generations: genList(3), barData: [21, 30, 19] },
  ITE: { name: "Information Technology Engineering", students: 65, subjects: 6, teachers: 5, generations: genList(3), barData: [20, 26, 15] },
  KH: { name: "Khmer Department", students: 90, subjects: 4, teachers: 3, generations: genList(6), barData: [17, 20, 22, 11, 25, 15] },
  MATH: { name: "Math Department", students: 80, subjects: 5, teachers: 4, generations: genList(8), barData: [12, 10, 18, 11, 20, 13, 24, 10] },
  PHYS: { name: "Physics Department", students: 70, subjects: 3, teachers: 3, generations: genList(7), barData: [13, 10, 23, 11, 17, 10, 20] },
  BIO: { name: "Biology Department", students: 60, subjects: 4, teachers: 2, generations: genList(5), barData: [11, 17, 20, 14, 20] },
};

const teacherPool = {
  DSE: ["Kim Sopheak", "Dara", "Sokly", "Borey", "Rith", "Makara", "Phally", "Leap", "Sokun", "Vicheka", "Sreyleak", "Dalin", "Niron", "Sokchea", "Phearun", "Sina", "Chan"],
  ITE: ["Chan Dara", "Sokly", "Lyheang", "Pov", "Sophy", "Ratanak", "Sokchea", "Monika", "Phirun", "Sokun", "Chanthou", "Bopha", "Samnang", "Chhay", "Visal", "Kosal", "Panha"],
  KH: ["Sopheap", "Vicheka", "Panha", "Neang", "Meng", "Bopha", "Ra", "Nita", "Sreypov", "Sareth", "Sokunthea", "Sreymom", "Rattana", "Kanha", "Lina", "Pich", "Thida"],
  MATH: ["Veasna", "Chan", "Sina", "Sreymom", "Kimsan", "Kimleng", "Channat", "Daro", "Chanthy", "Malis", "Vutha", "Rin", "Vichheka", "Sokchea", "Phearun", "Makara", "Rady"],
  PHYS: ["Chamroeun", "Sophal", "Piseth", "Leakhena", "Theara", "Kanha", "Rathana", "Sokun", "Sopheap", "Samnang", "Sreynith", "Vicheka", "Ra", "Sokly", "Dina", "Sreypov", "Neary"],
  BIO: ["Srean", "Kongkea", "Pisey", "Sareth", "Sokha", "Vichet", "Seyha", "Piset", "Nary", "Narin", "Mony", "Phally", "Leap", "Phearun", "Dalin", "Malis", "Sina"],
};

const degrees = ["Bachelor", "Master", "Ph.D."];
const subjects = ["Math", "Physics", "AI", "Data Science", "Networking", "Self Development", "Cyber Security", "Web Dev", "Biology", "Literature"];
const startTimes = ["08:00 AM", "09:00 AM", "10:00 AM", "01:00 PM", "02:00 PM"];
const endTimes = ["10:00 AM", "11:00 AM", "12:00 PM", "03:00 PM", "04:00 PM"];
const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function getUniqueTeachers(deptKey, usedNames) {
  const pool = teacherPool[deptKey];
  const names = [];
  let index = 0;
  while (names.length < 6 && index < pool.length) {
    const name = pool[index];
    if (!usedNames.has(name)) {
      names.push(name);
      usedNames.add(name);
    }
    index++;
  }
  return names;
}

export default function Dashboard() {
  const [selectedDept, setSelectedDept] = useState("all");

  // Filter handler
  function handleFilterChange(e) {
    setSelectedDept(e.target.value);
  }

  // Render the tables for a single department
  function renderDepartmentTables(deptKey) {
    const dept = departments[deptKey];
    const tables = [];
    let usedNames = new Set();

    for (let genIndex = 0; genIndex < dept.generations.length; genIndex++) {
      const gen = dept.generations[genIndex];
      const teacherNames = getUniqueTeachers(deptKey, usedNames);
      const rows = weekdays.map((day, i) => {
        const teacher = teacherNames[i % teacherNames.length];
        const subject = subjects[(genIndex * 2 + i) % subjects.length];
        const degree = degrees[(genIndex + i) % degrees.length];
        const start = startTimes[i % startTimes.length];
        const end = endTimes[i % endTimes.length];
        return (
          <tr key={day}>
            <td>{teacher}</td>
            <td>{day}</td>
            <td>{start}</td>
            <td>{end}</td>
            <td>{degree}</td>
            <td>{gen}</td>
            <td>{subject}</td>
          </tr>
        );
      });

      tables.push(
        <table key={gen}>
          <thead>
            <tr>
              <th colSpan={7}>{`${dept.name} - ${gen}`}</th>
            </tr>
            <tr>
              <th>Teacher Name</th>
              <th>Schedule</th>
              <th>Start Time</th>
              <th>End Time</th>
              <th>Degree</th>
              <th>Generation</th>
              <th>Subject</th>
            </tr>
          </thead>
          <tbody>{rows}</tbody>
        </table>
      );
    }
    return tables;
  }

  // Render all departments charts
  function renderAllDepartments() {
    return Object.entries(departments).map(([key, dept]) => (
      <div key={key} className="dept-row">
        <div className="graph-box">
          <h3>{dept.name} - Students Per Generation</h3>
          <Bar
            data={{
              labels: dept.generations.map((gen) => `${key}-${gen}`),
              datasets: [
                {
                  label: "Students",
                  data: dept.barData,
                  backgroundColor: barColors[key],
                },
              ],
            }}
            options={{ responsive: true, plugins: { legend: { display: false } } }}
          />
        </div>

        <div className="pie-box">
          <h3>{dept.name} Summary</h3>
          <Pie
            data={{
              labels: ["Students", "Teachers", "Subjects"],
              datasets: [
                {
                  data: [dept.students, dept.teachers, dept.subjects],
                  backgroundColor: ["#FF6384", "#36A2EB", "#FFCE56"],
                },
              ],
            }}
            options={{ responsive: true }}
          />
        </div>
      </div>
    ));
  }

  // Render single department charts and tables
  function renderSingleDepartment() {
    const dept = departments[selectedDept];
    const usedNames = new Set();
    const teacherNames = getUniqueTeachers(selectedDept, usedNames);

    return (
      <>
        <div className="dept-row">
          <div className="graph-box">
            <h3>{dept.name} - Students Per Generation</h3>
            <Bar
              data={{
                labels: dept.generations.map((gen) => `${selectedDept}-${gen}`),
                datasets: [
                  {
                    label: "Students",
                    data: dept.barData,
                    backgroundColor: "#851616",
                  },
                ],
              }}
              options={{ responsive: true, plugins: { legend: { display: false } } }}
            />
          </div>

          <div className="pie-box">
            <h3>{dept.name} Summary</h3>
            <Pie
              data={{
                labels: ["Students", "Teachers", "Subjects"],
                datasets: [
                  {
                    data: [dept.students, dept.teachers, dept.subjects],
                    backgroundColor: ["#FF6384", "#36A2EB", "#FFCE56"],
                  },
                ],
              }}
              options={{ responsive: true }}
            />
          </div>
        </div>

        <div>{renderDepartmentTables(selectedDept)}</div>
      </>
    );
  }

  return (
    <div className="page-wrapper">
      <div className="sidebar">
        <img
          src="https://upload.wikimedia.org/wikipedia/km/e/ee/Rupp_logo.png"
          alt="Logo"
          className="logo"
          width={50}
          height={50}
        />
        <h2>Admin Panel</h2>
        <a href="/admin/dashboard" className="active">
          <i className="fas fa-tachometer-alt"></i> Dashboard
        </a>
        <a href="/admin/students">
          <i className="fas fa-user-graduate"></i> Students
        </a>
        <a href="/admin/teachers">
          <i className="fas fa-chalkboard-teacher"></i> Teachers
        </a>
        <a href="/admin/subjects">
          <i className="fas fa-book"></i> Subjects
        </a>
        <a href="/admin/academic-management">
          <i className="fas fa-cog"></i> Academic Management
        </a>

        <button
  className="logout-btn"
  onClick={() => {
    // Add any logout logic here (e.g., clearing tokens) if needed
    window.location.href = "/login";
  }}
  style={{ background: "none", border: "none", cursor: "pointer", color: "inherit", font: "inherit", padding: 0 }}
>
  <i className="fas fa-user-circle"></i> Logout
</button>

      </div>

      <div className="main">
        <h1>Dashboard</h1>

        <div className="filter-container" style={{ marginBottom: "20px" }}>
          <label htmlFor="departmentSelect">
            <strong>Filter by Department:</strong>
          </label>
          <select
            id="departmentSelect"
            onChange={handleFilterChange}
            style={{ padding: "8px 12px", fontSize: "16px", width: "380px", borderRadius: "6px" }}
            value={selectedDept}
          >
            <option value="all">All Departments</option>
            <option value="DSE">Data Science and Engineering</option>
            <option value="ITE">Information Technology Engineering</option>
            <option value="KH">Khmer Department</option>
            <option value="MATH">Math Department</option>
            <option value="PHYS">Physics Department</option>
            <option value="BIO">Biology Department</option>
          </select>
        </div>

        <div className="card-container">
          <div className="card">
            <i className="fas fa-user-graduate"></i>
            <h3>120</h3>
            <p>Total Students</p>
          </div>
          <div className="card">
            <i className="fas fa-chalkboard-teacher"></i>
            <h3>18</h3>
            <p>Total Teachers</p>
          </div>
          <div className="card">
            <i className="fas fa-book"></i>
            <h3>7</h3>
            <p>Total Subjects</p>
          </div>
          <div className="card">
            <i className="fas fa-calendar"></i>
            <h3>2024-2025</h3>
            <p>Academic Year</p>
          </div>
        </div>

        {selectedDept === "all" ? renderAllDepartments() : renderSingleDepartment()}
      </div>
    </div>
  );
}
