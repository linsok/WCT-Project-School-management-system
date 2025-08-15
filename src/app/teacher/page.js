// src/app/page.js
// This component should be a client component if it has interactivity (like handling notifications dismissal)
// For now, it's static, so it can remain a Server Component if you prefer.
// If you add interactive elements, add 'use client'; at the top.

function ActivityPage() {
  return (
    <div id="activity-section" className="feature-section active"> {/* 'active' class can be handled by CSS if needed, or dynamically */}
      <h3 className="section-title">Recent Notifications</h3>
      <p>Welcome, John Doe! Here are your recent notifications:</p>

      <div className="notifications-container">
        <div className="notification-card">
          <h4>New Class Added</h4>
          <p>New Subject Added: Class A - Mathematics</p>
          <div className="time"><i className="far fa-clock"></i> 2 hours ago</div>
        </div>

        <div className="notification-card">
          <h4>New Student Added</h4>
          <p>Sophea Meas has been added to Class B. Please review the student profile.</p>
          <div className="time"><i className="far fa-clock"></i> 1 day ago</div>
        </div>

        <div className="notification-card">
          <h4>Syllabus Updated</h4>
          <p>Physics in Class C has updated syllabus. Please download the new materials.</p>
          <div className="time"><i className="far fa-clock"></i> 3 days ago</div>
        </div>

        <div className="notification-card">
          <h4>Enter Results Reminder</h4>
          <p>Please enter results for Class A - Mathematics by 2025-07-15.</p>
          <div className="time"><i className="far fa-clock"></i> 5 days ago</div>
        </div>
      </div>
    </div>
  );
}

export default ActivityPage;