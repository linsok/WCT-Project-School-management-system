import "@fortawesome/fontawesome-free/css/all.min.css";
import "@admin_asset/css/sidebar.css";

export const metadata = {
  title: "Student Management System",
  description: "Main root layout",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
