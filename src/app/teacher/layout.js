'use client';
import { usePathname } from 'next/navigation';
import Header from '../../teacher_components/common/Header';
import Nav from '../../teacher_components/common/Nav';

import './globals.css';

export default function RootLayout({ children }) {
  const pathname = usePathname();

  let currentFeatureTitle = 'Activity';
  let currentFeatureSubtitle = 'Notifications and Overview';

  // Remove any trailing slashes and make matching more robust
  const cleanPath = pathname.replace(/\/$/, '');

  if (cleanPath.endsWith('/activity')) {
    currentFeatureTitle = 'Activity';
    currentFeatureSubtitle = 'Notifications and Overview';
  } else if (cleanPath.endsWith('/teacher/classes')) {
    currentFeatureTitle = 'Classes';
    currentFeatureSubtitle = 'Manage your assigned classes and subjects';
  } else if (cleanPath.endsWith('/history')) {
    currentFeatureTitle = 'History';
    currentFeatureSubtitle = 'View past academic records and history';
  } else if (cleanPath.endsWith('/settings')) {
    currentFeatureTitle = 'Settings';
    currentFeatureSubtitle = 'Update your profile and preferences';
  }

  return (
    <html lang="en">
      <head>
        {/* Font Awesome CDN */}
        <link 
          rel="stylesheet" 
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" 
          integrity="sha512-iecdLmaskl7CVkqkXNQ/ZH/XLlvWZOJyj7Yy7tcenmpD1ypASozpmT/E0iPtmFIB46ZmdtAc9eNBvH0H/ZpiBw==" 
          crossOrigin="anonymous" 
          referrerPolicy="no-referrer" 
        />
        {/* Preconnect to improve performance */}
        <link rel="preconnect" href="https://cdnjs.cloudflare.com" />
      </head>
      <body>
        <div className="container">
          <Nav />
          <div className="main-content">
            <Header
              currentFeatureTitle={currentFeatureTitle}
              currentFeatureSubtitle={currentFeatureSubtitle}
            />
            <div className="content-area">
              {children}
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}