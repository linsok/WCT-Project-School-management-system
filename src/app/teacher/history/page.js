// src/app/history/page.js
'use client';

import React, { useState } from 'react';

function HistoryPage() {
  const [currentView, setCurrentView] = useState('classList'); // 'classList', 'yearList', 'classesInYear', 'studentList', 'studentDetails'
  const [selectedHistoryClass, setSelectedHistoryClass] = useState(null);
  const [selectedHistoryYear, setSelectedHistoryYear] = useState(null);
  const [selectedClassInYear, setSelectedClassInYear] = useState(null);
  const [selectedHistoryStudent, setSelectedHistoryStudent] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Dummy data (replace with actual data fetching)
  const historyClassesData = [
    { id: 'IT_Class', name: 'IT Class' },
    { id: 'Science_Class', name: 'Science Class' },
    { id: 'Arts_Class', name: 'Arts Class' },
  ];

  // Academic years available for each class
  const historyYearsByClass = {
    'IT_Class': ['2022-2023', '2023-2024', '2024-2025'],
    'Science_Class': ['2023-2024', '2024-2025'],
    'Arts_Class': ['2024-2025'],
  };

  // Classes available in each year (for the selected class type)
  const classesInYearByClass = {
    'IT_Class': {
      '2022-2023': [
        { id: 'IT_2022_A', name: 'IT Class A', students: 25 },
        { id: 'IT_2022_B', name: 'IT Class B', students: 23 }
      ],
      '2023-2024': [
        { id: 'IT_2023_A', name: 'IT Class A', students: 28 },
        { id: 'IT_2023_B', name: 'IT Class B', students: 26 },
        { id: 'IT_2023_C', name: 'IT Class C', students: 24 }
      ],
      '2024-2025': [
        { id: 'IT_2024_A', name: 'IT Class A', students: 30 },
        { id: 'IT_2024_B', name: 'IT Class B', students: 29 }
      ]
    },
    'Science_Class': {
      '2023-2024': [
        { id: 'SCI_2023_A', name: 'Science Class A', students: 22 }
      ],
      '2024-2025': [
        { id: 'SCI_2024_A', name: 'Science Class A', students: 24 },
        { id: 'SCI_2024_B', name: 'Science Class B', students: 21 }
      ]
    },
    'Arts_Class': {
      '2024-2025': [
        { id: 'ARTS_2024_A', name: 'Arts Class A', students: 18 }
      ]
    }
  };

  // Students in each specific class
  const historyStudentsByClass = {
    'IT_2023_A': [
      { id: 'IT001', name: 'Alice Johnson', department: 'Information Technology' },
      { id: 'IT002', name: 'Bob Smith', department: 'Information Technology' },
      { id: 'IT003', name: 'Charlie Brown', department: 'Information Technology' }
    ],
    'IT_2023_B': [
      { id: 'IT004', name: 'Diana Prince', department: 'Information Technology' },
      { id: 'IT005', name: 'Edward Wilson', department: 'Information Technology' }
    ],
    'SCI_2024_A': [
      { id: 'SCI001', name: 'Frank Miller', department: 'Science' },
      { id: 'SCI002', name: 'Grace Lee', department: 'Science' }
    ]
    // Add more student data as needed
  };

  // Student academic details
  const studentHistoryDetails = {
    'IT001': [
      { subject: 'Mathematics', score: 85, grade: 'A', rank: 1, date: '2024-01-15' },
      { subject: 'Computer Science', score: 90, grade: 'A+', rank: 1, date: '2024-01-15' },
      { subject: 'Database Systems', score: 88, grade: 'A', rank: 2, date: '2024-01-15' },
    ],
    'IT002': [
      { subject: 'Mathematics', score: 78, grade: 'B+', rank: 5, date: '2024-01-15' },
      { subject: 'Computer Science', score: 82, grade: 'A-', rank: 3, date: '2024-01-15' },
    ],
    'SCI001': [
      { subject: 'Physics', score: 92, grade: 'A+', rank: 1, date: '2024-01-15' },
      { subject: 'Chemistry', score: 89, grade: 'A', rank: 2, date: '2024-01-15' },
    ]
    // Add more student details as needed
  };

  // Filter classes based on search term
  const filteredHistoryClasses = historyClassesData.filter(cls =>
    cls.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleClassClick = (clsId, clsName) => {
    setSelectedHistoryClass({ id: clsId, name: clsName });
    setSelectedHistoryYear(null);
    setSelectedClassInYear(null);
    setSelectedHistoryStudent(null);
    setSearchTerm(''); // Clear search when navigating
    setCurrentView('yearList');
  };

  const handleYearClick = (year) => {
    setSelectedHistoryYear(year);
    setSelectedClassInYear(null);
    setSelectedHistoryStudent(null);
    setCurrentView('classesInYear');
  };

  const handleClassInYearClick = (classData) => {
    setSelectedClassInYear(classData);
    setSelectedHistoryStudent(null);
    setCurrentView('studentList');
  };

  const handleStudentClick = (studentId, studentName) => {
    setSelectedHistoryStudent({ id: studentId, name: studentName });
    setCurrentView('studentDetails');
  };

  return (
    <div id="academic-history-section" className="feature-section">
      <div className="fade-in">
        <div className="classes-header">
          <h3 className="section-title" id="academic-history-title">Academic History</h3>
          {currentView === 'classList' && (
            <div className="search-container">
              <input
                type="text"
                placeholder="Search classes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="class-search-input"
              />
              <i className="fas fa-search search-icon"></i>
            </div>
          )}
        </div>
      </div>

      {/* Class List View */}
      {currentView === 'classList' && (
        <div id="class-history-list-container" className="class-list">
          {filteredHistoryClasses.map((cls) => (
            <div
              key={cls.id}
              className="class-item"
              onClick={() => handleClassClick(cls.id, cls.name)}
            >
              <h4>{cls.name}</h4>
              <p>View academic history</p>
            </div>
          ))}
          {filteredHistoryClasses.length === 0 && searchTerm && (
            <div className="no-results">
              <p>No classes found matching "{searchTerm}"</p>
            </div>
          )}
        </div>
      )}

      {/* Academic Years for Selected Class - Stacked Layout */}
      {currentView === 'yearList' && selectedHistoryClass && (
        <div id="years-in-history" style={{ marginTop: '30px' }}>
          <h3 className="section-title" id="years-history-title">
            Academic Years for {selectedHistoryClass.name}
          </h3>
          <div className="nav-buttons">
            <button 
              className="btn btn-secondary" 
              onClick={() => {
                setCurrentView('classList');
                setSelectedHistoryClass(null);
              }}
            >
              <i className="fas fa-arrow-left"></i> Back to Classes
            </button>
          </div>
          <div id="history-year-list" className="year-list-stacked">
            {(historyYearsByClass[selectedHistoryClass.id] || []).map((year) => (
              <div
                key={year}
                className="year-item-stacked"
                onClick={() => handleYearClick(year)}
              >
                <h4>{year}</h4>
                <p>
                  {classesInYearByClass[selectedHistoryClass.id]?.[year]?.length || 0} classes available
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Classes in Selected Year */}
      {currentView === 'classesInYear' && selectedHistoryClass && selectedHistoryYear && (
        <div id="classes-in-year" style={{ marginTop: '30px' }}>
          <h3 className="section-title">
            {selectedHistoryClass.name} Classes in {selectedHistoryYear}
          </h3>
          <div className="nav-buttons">
            <button 
              className="btn btn-secondary" 
              onClick={() => setCurrentView('yearList')}
            >
              <i className="fas fa-arrow-left"></i> Back to Years
            </button>
          </div>
          <div id="class-in-year-list" className="class-list">
            {(classesInYearByClass[selectedHistoryClass.id]?.[selectedHistoryYear] || []).map((classData) => (
              <div
                key={classData.id}
                className="class-item"
                onClick={() => handleClassInYearClick(classData)}
              >
                <h4>{classData.name}</h4>
                <p>{classData.students} students</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Student List in Selected Class */}
      {currentView === 'studentList' && selectedClassInYear && (
        <div id="students-in-history" style={{ marginTop: '30px' }}>
          <h3 className="section-title" id="students-history-title">
            Students in {selectedClassInYear.name} ({selectedHistoryYear})
          </h3>
          <div className="nav-buttons">
            <button 
              className="btn btn-secondary" 
              onClick={() => setCurrentView('classesInYear')}
            >
              <i className="fas fa-arrow-left"></i> Back to Classes
            </button>
          </div>

          {/* Student Table */}
          <div className="student-table" style={{ marginTop: '20px' }}>
            <table id="studentTable">
              <thead>
                <tr>
                  <th>Student ID</th>
                  <th>Full Name</th>
                  <th>Department</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {(historyStudentsByClass[selectedClassInYear.id] || []).map((student) => (
                  <tr 
                    key={student.id}
                    className="student-row"
                    onClick={() => handleStudentClick(student.id, student.name)}
                  >
                    <td>{student.id}</td>
                    <td>{student.name}</td>
                    <td>{student.department}</td>
                    <td>
                      <button 
                        className="btn btn-primary view-details-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleStudentClick(student.id, student.name);
                        }}
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
                {(!historyStudentsByClass[selectedClassInYear.id] || historyStudentsByClass[selectedClassInYear.id].length === 0) && (
                  <tr>
                    <td colSpan={4} className="no-data">
                      No students found in this class.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Student Details */}
      {currentView === 'studentDetails' && selectedHistoryStudent && (
        <div id="student-history-details" style={{ marginTop: '30px' }}>
          <h3 className="section-title" id="student-details-title">
            Academic History for {selectedHistoryStudent.name}
          </h3>
          <div className="nav-buttons">
            <button 
              className="btn btn-secondary" 
              id="back-to-history-students-btn" 
              onClick={() => setCurrentView('studentList')}
            >
              <i className="fas fa-arrow-left"></i> Back to Students
            </button>
          </div>
          <div className="student-history-details">
            <table className="history-table">
              <thead>
                <tr>
                  <th>Subject</th>
                  <th>Score</th>
                  <th>Grade</th>
                  <th>Rank</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody id="history-details-content">
                {(studentHistoryDetails[selectedHistoryStudent.id] || []).map((detail, index) => (
                  <tr key={index}>
                    <td>{detail.subject}</td>
                    <td>{detail.score}</td>
                    <td>{detail.grade}</td>
                    <td>{detail.rank}</td>
                    <td>{detail.date}</td>
                  </tr>
                ))}
                {(!studentHistoryDetails[selectedHistoryStudent.id] || studentHistoryDetails[selectedHistoryStudent.id].length === 0) && (
                  <tr>
                    <td colSpan={5} className="no-data">
                      No academic history found for this student.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default HistoryPage;