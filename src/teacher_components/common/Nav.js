'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

function Nav() {
  const pathname = usePathname();

  // Helper function to check if a link is active
  const isActive = (href) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <div className="page-wrapper">
      <div className="sidebar">
        <img
          src="https://www.rupp.edu.kh/logo/rupp_logo.png"
          alt="Logo"
          className="logo"
          width={50}
          height={50}
        />
        <h2>Teacher Dashboard</h2>
        
        <Link 
          href="/teacher/activity" 
          className={isActive('/teacher/activity') ? 'active' : ''}
          data-feature="activity"
        >
          <i className="fas fa-tachometer-alt"></i> Activity
        </Link>
        
        <Link 
          href="/teacher/classes" 
          className={isActive('/teacher/classes') ? 'active' : ''}
          data-feature="classes"
        >
          <i className="fas fa-chalkboard-teacher"></i> Classes
        </Link>
        
        <Link 
          href="/teacher/history" 
          className={isActive('/teacher//academic-history') ? 'active' : ''}
          data-feature="academic-history"
        >
          <i className="fas fa-history"></i> Academic History
        </Link>
        
        <Link 
          href="/teacher/settings" 
          className={isActive('/teacher/settings') ? 'active' : ''}
          data-feature="settings"
        >
          <i className="fas fa-cog"></i> Settings
        </Link>

        <a 
          href="#" 
          className="logout-btn"
          onClick={(e) => {
            e.preventDefault();
            // Add your logout logic here
            console.log('Logout clicked');
          }}
        >
          <i className="fas fa-sign-out-alt"></i> Logout
        </a>
      </div>
    </div>
  );
}

export default Nav;