import "@fortawesome/fontawesome-free/css/all.min.css";
import "@admin_asset/css/sidebar.css";
 // Global sidebar for all pages

export const metadata = {
  title: "Admin Panel",
  description: "Admin panel layout",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}



