'use client';

import Image from 'next/image';
import '../../../student_asset/css/sidebar.css'; // lowercase per your last request
import '../../../student_asset/css/Profile.css';

export default function ProfilePage() {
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
        <h1>Profile</h1>

        <div className="profile-container">
          <div className="profile-left">
            <div className="photo-box">
              <Image
                id="studentPhoto"
                src="/asset/image/profile.png" // local image inside public folder
                alt="Student Photo"
                width={150}
                height={150}
                className="student-photo"
              />
              <p className="student-id">ID: 202300123</p>
            </div>
          </div>

          <div className="profile-right">
            <div className="profile-box">
              <h2>Student Information</h2>
              <div className="profile-info">
                <div><span>Full Name:</span> Charles Leclerc</div>
                <div><span>Email:</span> Leclerc@email.com</div>
                <div><span>Phone Number:</span> 0123456789</div>
                <div><span>Date of Birth:</span> 01-Jan-2003</div>
                <div><span>Address:</span> Phnom Penh, Cambodia</div>
                <div><span>Program:</span> Data Science</div>
                <div><span>Current Year:</span> Year 2</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
