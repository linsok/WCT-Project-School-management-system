// src/app/classes/page.js
'use client'; // This component has client-side interactivity (state management, event handlers)

import React, { useState, useEffect } from 'react';

function ClassesPage() {
  const [currentView, setCurrentView] = useState('classList'); // 'classList', 'studentScoring'
  const [selectedClass, setSelectedClass] = useState(null);
  const [studentScores, setStudentScores] = useState({});
  const [searchTerm, setSearchTerm] = useState('');

  // Dummy data for demonstration
  const classesData = [
    { id: 'IT_Class', name: 'IT Class', subjects: 5 },
    { id: 'Science_Class', name: 'Science Class', subjects: 3 },
    { id: 'Arts_Class', name: 'Arts Class', subjects: 4 },
  ];

  // Student data for classes
  const studentsData = {
    IT_Class: [
      { id: 'stu001', name: 'Alice Johnson' },
      { id: 'stu002', name: 'Bob Smith' },
      { id: 'stu003', name: 'Charlie Brown' },
      { id: 'stu004', name: 'Diana Prince' },
      { id: 'stu005', name: 'Edward Norton' },
      { id: 'stu006', name: 'Fiona Green' },
      { id: 'stu007', name: 'George Wilson' },
      { id: 'stu008', name: 'Hannah Davis' }
    ],
    Science_Class: [
      { id: 'stu101', name: 'Ivan Petrov' },
      { id: 'stu102', name: 'Julia Roberts' },
      { id: 'stu103', name: 'Kevin Lee' },
      { id: 'stu104', name: 'Maria Garcia' }
    ],
    Arts_Class: [
      { id: 'stu201', name: 'Nina Patel' },
      { id: 'stu202', name: 'Oscar Chen' },
      { id: 'stu203', name: 'Paula Rodriguez' }
    ]
  };

  // Filter classes based on search term
  const filteredClasses = classesData.filter(cls =>
    cls.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleClassClick = (classId, className) => {
    setSelectedClass({ id: classId, name: className });
    setCurrentView('studentScoring');
    
    // Initialize student scores if not already set
    if (!studentScores[classId]) {
      const initialScores = {};
      studentsData[classId]?.forEach(student => {
        initialScores[student.id] = {
          attendance: '',
          quiz: '',
          homework: '',
          midterm: '',
          final: '',
          project: ''
        };
      });
      setStudentScores(prev => ({ ...prev, [classId]: initialScores }));
    }
  };

  const handleScoreChange = (studentId, scoreType, value) => {
    // Validate input (0-100)
    if (value !== '' && (isNaN(value) || value < 0 || value > 100)) {
      return;
    }

    setStudentScores(prev => ({
      ...prev,
      [selectedClass.id]: {
        ...prev[selectedClass.id],
        [studentId]: {
          ...prev[selectedClass.id][studentId],
          [scoreType]: value
        }
      }
    }));
  };

  const handleSaveAllScores = () => {
    const classScores = studentScores[selectedClass.id];
    console.log('Saving scores for', selectedClass.name, classScores);
    
    // Count how many students have at least one score entered
    const studentsWithScores = Object.keys(classScores).filter(studentId => {
      const scores = Object.values(classScores[studentId]);
      return scores.some(score => score !== '');
    }).length;

    alert(`Scores saved for ${selectedClass.name}!\n${studentsWithScores} students have scores entered.`);
    // Here you would typically send the data to your backend API
  };

  const calculateTotal = (studentScores) => {
    if (!studentScores) return '';
    
    const scores = Object.values(studentScores);
    const validScores = scores.filter(score => score !== '' && !isNaN(score));
    if (validScores.length === 0) return '';
    
    const total = validScores.reduce((sum, score) => sum + parseFloat(score), 0);
    return total.toFixed(1);
  };

  const getInputClassName = (value) => {
    let className = 'score-input';
    if (value !== '') {
      const numValue = parseFloat(value);
      if (numValue >= 0 && numValue <= 100) {
        className += ' valid';
      } else {
        className += ' invalid';
      }
    }
    return className;
  };

  return (
    <div id="classes-section" className="feature-section">
      {currentView === 'classList' && (
        <div className="fade-in">
          <div className="classes-header">
            <h3 className="section-title" id="classes-section-title">
              Classes You Teach
            </h3>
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
          </div>
          <div id="class-list-container" className="class-list">
            {filteredClasses.map((cls) => (
              <div
                key={cls.id}
                className="class-item"
                data-class-id={cls.id}
                data-class-name={cls.name}
                onClick={() => handleClassClick(cls.id, cls.name)}
              >
                <h4>{cls.name}</h4>
                <p>{studentsData[cls.id]?.length || 0} Students • {cls.subjects} Subjects</p>
              </div>
            ))}
          </div>
          {filteredClasses.length === 0 && searchTerm && (
            <div className="no-results">
              <p>No classes found matching "{searchTerm}"</p>
            </div>
          )}
        </div>
      )}

      {currentView === 'studentScoring' && selectedClass && (
        <div className="student-scoring-page fade-in">
          <div className="nav-buttons">
            <button 
              className="btn btn-secondary" 
              onClick={() => setCurrentView('classList')}
            >
              <i className="fas fa-arrow-left"></i> Back to Classes
            </button>
          </div>

          <div className="scoring-header">
            <h3 className="scoring-title">
              Student Scores
            </h3>
            <p className="class-info">
              {selectedClass.name} • {studentsData[selectedClass.id]?.length || 0} Students
            </p>
          </div>

          <div className="table-container">
            <table className="scoring-table">
              <thead>
                <tr>
                  <th>
                    <span className="header-icon">🆔</span>
                    Student ID
                  </th>
                  <th>
                    <span className="header-icon">👤</span>
                    Name
                  </th>
                  <th>
                    <span className="header-icon">📅</span>
                    Attendance
                  </th>
                  <th>
                    <span className="header-icon">📝</span>
                    Quiz
                  </th>
                  <th>
                    <span className="header-icon">📚</span>
                    Homework
                  </th>
                  <th>
                    <span className="header-icon">📊</span>
                    Mid Term
                  </th>
                  <th>
                    <span className="header-icon">🎯</span>
                    Final
                  </th>
                  <th>
                    <span className="header-icon">💼</span>
                    Project
                  </th>
                  <th>
                    <span className="header-icon">🏆</span>
                    Total
                  </th>
                </tr>
              </thead>
              <tbody>
                {studentsData[selectedClass.id]?.map((student, index) => (
                  <tr key={student.id}>
                    <td className="student-id">{student.id}</td>
                    <td className="student-name">{student.name}</td>
                    <td>
                      <input
                        type="number"
                        min="0"
                        max="100"
                        placeholder="0-100"
                        value={studentScores[selectedClass.id]?.[student.id]?.attendance || ''}
                        onChange={(e) => handleScoreChange(student.id, 'attendance', e.target.value)}
                        className={getInputClassName(studentScores[selectedClass.id]?.[student.id]?.attendance)}
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        min="0"
                        max="100"
                        placeholder="0-100"
                        value={studentScores[selectedClass.id]?.[student.id]?.quiz || ''}
                        onChange={(e) => handleScoreChange(student.id, 'quiz', e.target.value)}
                        className={getInputClassName(studentScores[selectedClass.id]?.[student.id]?.quiz)}
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        min="0"
                        max="100"
                        placeholder="0-100"
                        value={studentScores[selectedClass.id]?.[student.id]?.homework || ''}
                        onChange={(e) => handleScoreChange(student.id, 'homework', e.target.value)}
                        className={getInputClassName(studentScores[selectedClass.id]?.[student.id]?.homework)}
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        min="0"
                        max="100"
                        placeholder="0-100"
                        value={studentScores[selectedClass.id]?.[student.id]?.midterm || ''}
                        onChange={(e) => handleScoreChange(student.id, 'midterm', e.target.value)}
                        className={getInputClassName(studentScores[selectedClass.id]?.[student.id]?.midterm)}
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        min="0"
                        max="100"
                        placeholder="0-100"
                        value={studentScores[selectedClass.id]?.[student.id]?.final || ''}
                        onChange={(e) => handleScoreChange(student.id, 'final', e.target.value)}
                        className={getInputClassName(studentScores[selectedClass.id]?.[student.id]?.final)}
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        min="0"
                        max="100"
                        placeholder="0-100"
                        value={studentScores[selectedClass.id]?.[student.id]?.project || ''}
                        onChange={(e) => handleScoreChange(student.id, 'project', e.target.value)}
                        className={getInputClassName(studentScores[selectedClass.id]?.[student.id]?.project)}
                      />
                    </td>
                    <td className="total-score">
                      {calculateTotal(studentScores[selectedClass.id]?.[student.id] || {})}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="action-buttons">
            <button
              onClick={handleSaveAllScores}
              className="btn btn-success"
            >
              <i className="fas fa-save"></i> Save All Scores
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ClassesPage;