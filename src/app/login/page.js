'use client';
import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import '@admin_asset/css/login.css';

export default function LoginPage() {
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();

    const roleSelect = document.getElementById("role").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
      // Call Strapi authentication
      const res = await fetch('http://localhost:1337/api/auth/local/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier: email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        // Extract role from Strapi user
        const userRole = data.user.role.name.toLowerCase(); // "admin", "teacher", "student"

        // Redirect based on role
        if (userRole === "admin") {
          router.push("/admin");
        } else if (userRole === "teacher") {
          router.push("/teacher");
        } else {
          router.push("/student");
        }
      } else {
        // Show Strapi error message
        alert(data.error?.message || "Login failed");
      }
    } catch (error) {
      console.error(error);
      alert("An error occurred. Please try again.");
    }
  };

  return (
    <div className="container">
      <div className="left-panel">
        <Image
          src="/asset/image/photo_2025-06-28_19-23-28.jpg"
          alt="University Logo or Illustration"
          width={400}
          height={300}
          className="image"
        />
        <h1>Welcome!</h1>
        <p>Login to manage results and classes effectively.</p>
      </div>
      <div className="right-panel">
        <h2 className="form-title"><span style={{ color: '#851616' }}>User Sign In</span></h2>
        <p className="tagline">Student Result Management System</p>

        <form id="loginForm" onSubmit={handleLogin}>
          <div className="form-group">
            <label htmlFor="role">Select Role</label>
            <select id="role" required>
              <option value="admin">Admin</option>
              <option value="teacher">Teacher</option>
              <option value="student">Student</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" placeholder="Email address" required />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input type="password" id="password" placeholder="Password" required />
          </div>

          <br /><br />
          <button type="submit" className="btn btn-primary">Sign In</button>
        </form>
      </div>
    </div>
  );
}
