'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import '../../../student_asset/css/sidebar.css';
import '../../../student_asset/css/Dashboard.css';
import '../../../student_asset/css/calendar.css';

export default function DashboardPage() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [monthYear, setMonthYear] = useState('');
  const [weekdays, setWeekdays] = useState([]);
  const [days, setDays] = useState([]);
  const [todayName, setTodayName] = useState('');
  const [todaySchedule, setTodaySchedule] = useState([]);

  const weeklySchedule = {
    Monday: [
      { time: '07:00', subject: 'DBDM (Lecture)', room: 'STEM305' },
      { time: '09:00', subject: 'DBDM (Lab)', room: 'STEM305' }
    ],
    Tuesday: [
      { time: '07:00', subject: 'DSA', room: 'STEM305' },
      { time: '11:00', subject: 'IML', room: 'STEM305' }
    ],
    Wednesday: [
      { time: '07:00', subject: 'PP', room: 'STEM305' }
    ],
    Thursday: [
      { time: '08:00', subject: 'IML', room: 'STEM305' },
      { time: '10:00', subject: 'DM', room: 'STEM305' }
    ],
    Friday: [
      { time: '07:00', subject: 'APDS', room: 'STEM305' },
      { time: '11:00', subject: 'DM', room: 'STEM305' }
    ],
    Saturday: [
      { time: '07:00', subject: 'WTC (Lecture)', room: 'STEM305' },
      { time: '09:00', subject: 'WTC (Lab)', room: 'STEM305' }
    ],
    Sunday: []
  };

  useEffect(() => {
    const updateCalendar = (date) => {
      const monthNames = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
      ];
      const daysInWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      setMonthYear(`${monthNames[date.getMonth()]} ${date.getFullYear()}`);
      setWeekdays(daysInWeek);

      const firstDay = new Date(date.getFullYear(), date.getMonth(), 1);
      const lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0);
      const dayArray = [];

      for (let i = 0; i < firstDay.getDay(); i++) {
        dayArray.push(null);
      }
      for (let d = 1; d <= lastDay.getDate(); d++) {
        dayArray.push(d);
      }
      setDays(dayArray);
    };

    updateCalendar(currentDate);

    const today = new Date();
    const todayDayName = today.toLocaleDateString('en-US', { weekday: 'long' });
    setTodayName(todayDayName);
    setTodaySchedule(weeklySchedule[todayDayName] || []);
  }, [currentDate]);

  const handlePrev = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleNext = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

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
          <i className="fas fa-user-circle"></i> Log Out
        </a>
      </div>

      <div className="main">
        <h1>Dashboard</h1>

        <div className="card-container">
          <a href="/Dashboard_GPA" className="card">
            <i className="fas fa-school"></i>
            <h3>GPA</h3>
          </a>
          <a href="/Dashboard_TotalSubject" className="card">
            <i className="fas fa-paste"></i>
            <h3>Total Subject</h3>
          </a>
          <a href="/Dashboard_AcademicYear" className="card">
            <i className="fas fa-graduation-cap"></i>
            <h3>Academic Year</h3>
          </a> 
          <a href="/Dashboard_RecentResultTable" className="card">
            <i className="far fa-file-alt"></i>
            <h3>Recent Result Table</h3>
          </a>
        </div>

        <div className="dashboard-bottom" style={{ display: 'flex', gap: '40px', alignItems: 'flex-start', flexWrap: 'wrap' }}>
          {/* Calendar */}
          <div className="calendar-container" style={{ flex: '1 1 45%', maxWidth: '45%' }}>
            <div className="calendar">
              <div className="calendar-header">
                <button id="prev" onClick={handlePrev}>&#8592;</button>
                <h2 id="month-year">{monthYear}</h2>
                <button id="next" onClick={handleNext}>&#8594;</button>
              </div>
              <div className="calendar-weekdays" style={{ display: 'flex' }}>
                {weekdays.map((day) => (
                  <div key={day} className="weekday" style={{ flex: 1, textAlign: 'center' }}>{day}</div>
                ))}
              </div>
              <div className="calendar-days" style={{ display: 'flex', flexWrap: 'wrap' }}>
                {days.map((day, index) => {
                  const isToday =
                    day === new Date().getDate() &&
                    currentDate.getMonth() === new Date().getMonth() &&
                    currentDate.getFullYear() === new Date().getFullYear();

                  return day ? (
                    <div
                      key={index}
                      className={`calendar-day ${isToday ? 'today' : ''}`}
                      style={{
                        flexBasis: '14.28%',
                        boxSizing: 'border-box',
                        padding: '8px',
                        border: isToday ? '2px solid #4caf50' : '1px solid #ccc',
                        borderRadius: '4px',
                        textAlign: 'center',
                        marginBottom: '4px',
                        fontWeight: isToday ? 'bold' : 'normal',
                        backgroundColor: isToday ? '#4caf50' : 'transparent',
                        color: isToday ? 'white' : 'black',
                      }}
                    >
                      {day}
                    </div>
                  ) : (
                    <div key={index} className="calendar-day empty" style={{ flexBasis: '14.28%', padding: '8px' }}></div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Today's Schedule */}
          <div className="today-schedule-box">
            <div className="today-schedule">
              <h2>Schedule for Today's Class ({todayName})</h2>
              {todaySchedule.length > 0 ? (
                <table className="schedule-table" style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr>
                      <th style={{ borderBottom: '1.5px solid #000000ff', padding: '15px' }}>Time</th>
                      <th style={{ borderBottom: '1.5px solid #000000ff', padding: '15px' }}>Subject</th>
                      <th style={{ borderBottom: '1.5px solid #000000ff', padding: '15px' }}>Room</th>
                    </tr>
                  </thead>
                  <tbody>
                    {todaySchedule.map((item, index) => (
                      <tr key={index}>
                        <td style={{ borderBottom: '1px solid #eee', padding: '15px' }}>{item.time}</td>
                        <td style={{ borderBottom: '1px solid #eee', padding: '15px' }}>{item.subject}</td>
                        <td style={{ borderBottom: '1px solid #eee', padding: '15px' }}>{item.room}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p>No classes scheduled for today.</p>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
