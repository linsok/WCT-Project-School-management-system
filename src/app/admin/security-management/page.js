"use client";
import "../../../admin_asset/css/admin.css";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function SecurityManagementPage() {
  const [users, setUsers] = useState([]);
  const [selectedRole, setSelectedRole] = useState("student");

  const [selectedDepartment, setSelectedDepartment] = useState("");
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedGeneration, setSelectedGeneration] = useState("");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [studentIdInput, setStudentIdInput] = useState("");
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [credentialsTable, setCredentialsTable] = useState([]);

  // Fetch all users by role
  useEffect(() => {
    async function fetchUsers() {
      try {
        const res = await fetch(`/api/users?role=${selectedRole}`);
        const data = await res.json();
        setUsers(data);
      } catch (err) {
        console.error("Failed to load users", err);
      }
    }
    fetchUsers();
  }, [selectedRole]);

  // Generate random password
  const generatePassword = (length = 8) => {
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let result = "";
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  };

  // Generate email based on role
  const generateEmail = (fullName, role) => {
    if (!fullName) return "";
    const parts = fullName.trim().toLowerCase().split(" ");
    const namePart = parts.join(""); // remove spaces
    const suffix = role === "student" ? "3623" : "8253";
    return `${namePart}.${suffix}@rupp.edu.kh`;
  };

  // When user ID is entered
  const onUserIdChange = (e) => {
    const idStr = e.target.value;
    setStudentIdInput(idStr);

    const idNum = parseInt(idStr);
    if (isNaN(idNum)) {
      setName("");
      setEmail("");
      setPassword("");
      setSelectedUserId(null);
      return;
    }

    const selectedUser = users.find((u) => u.id === idNum);
    if (!selectedUser) {
      setName("");
      setEmail("");
      setPassword("");
      setSelectedUserId(null);
      return;
    }

    setSelectedUserId(idNum);
    setName(selectedUser.name);
    setEmail(generateEmail(selectedUser.name, selectedRole));
    setPassword(generatePassword(10));
  };

  // Save single user credentials
  const handleSave = async () => {
    if (!selectedUserId || !email || !password || !name) {
      alert("Please fill in all fields.");
      return;
    }
    try {
      const res = await fetch(`/api/users/${selectedUserId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "x-user-role": selectedRole,
        },
        body: JSON.stringify({ email, password, name, contact }),
      });

      if (res.ok) {
        alert("Credentials updated successfully!");
        setEmail("");
        setPassword("");
        setName("");
        setContact("");
        setSelectedUserId(null);
        setStudentIdInput("");
      } else {
        alert("Failed to update credentials.");
      }
    } catch (error) {
      console.error(error);
      alert("Error updating credentials.");
    }
  };

  // Inline edit
  // Inline edit - update users state directly
const updateUserField = (idx, field, value) => {
  setUsers((prev) => {
    const updated = [...prev];
    // Find actual index in full users list
    const realIndex = prev.findIndex((u) => u.id === filteredUsers[idx].id);
    if (realIndex !== -1) {
      updated[realIndex] = { ...updated[realIndex], [field]: value };
    }
    return updated;
  });
};


  const saveUser = async (user) => {
    try {
      const res = await fetch(`/api/users/${user.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "x-user-role": selectedRole,
        },
        body: JSON.stringify({
          name: user.name,
          gender: user.gender,
          email: user.email,
          password: user.password,
        }),
      });

      if (res.ok) {
        alert("User updated successfully!");
      } else {
        alert("Failed to update user.");
      }
    } catch (error) {
      console.error(error);
    }
  };

  // Filtering logic
  const filteredUsers = users.filter((u) => {
    return (
      (!selectedDepartment || u.department === selectedDepartment) &&
      (!selectedClass || u.class === selectedClass) &&
      (!selectedGeneration || u.generation === selectedGeneration)
    );
  });

  return (
    <div className="page-wrapper">
      <div className="sidebar">
        <Image
          src="https://upload.wikimedia.org/wikipedia/km/e/ee/Rupp_logo.png"
          alt="Logo"
          width={50}
          height={50}
          className="logo"
        />
        <h2>Admin Panel</h2>
        <Link href="/admin/dashboard"><i className="fas fa-tachometer-alt"></i> Dashboard</Link>
        <Link href="/admin/students"><i className="fas fa-user-graduate"></i> Students</Link>
        <Link href="/admin/teachers"><i className="fas fa-chalkboard-teacher"></i> Teachers</Link>
        <Link href="/admin/subjects"><i className="fas fa-book"></i> Subjects</Link>
        <Link href="/admin/academic-management"><i className="fas fa-cog"></i> Academic Management</Link>
        <button
          className="logout-btn"
          onClick={() => { window.location.href = "/login"; }}
          style={{ background: "none", border: "none", cursor: "pointer", color: "inherit", font: "inherit", padding: 0 }}
        >
          <i className="fas fa-user-circle"></i> Logout
        </button>
      </div>

      <div className="main">
        <h1>
          <Link href="/admin/academic-management" style={{ textDecoration: "none", color: "inherit" }}>
            <i className="fas fa-arrow-left"></i>
          </Link>
          Security Management
        </h1>

        {/* Role Select */}
        <div className="form-group" style={{ marginBottom: "20px" }}>
          <label>Select Role:</label>
          <select value={selectedRole} onChange={(e) => setSelectedRole(e.target.value)}>
            <option value="student">Student</option>
            <option value="teacher">Teacher</option>
          </select>
        </div>

        {/* ID Input */}
        <div className="form-group">
          <label>Enter ID:</label>
          <input
            type="text"
            placeholder="Enter ID"
            value={studentIdInput}
            onChange={onUserIdChange}
          />
        </div>

        {/* Name */}
        <div className="form-group">
          <label>Name:</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
        </div>

        {/* Contact */}
        <div className="form-group">
          <label>Contact:</label>
          <input type="text" value={contact} onChange={(e) => setContact(e.target.value)} />
        </div>

        {/* Email */}
        <div className="form-group">
          <label>Email:</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>

        {/* Password */}
        <div className="form-group">
          <label>Password:</label>
          <input type="text" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>

        <button onClick={handleSave} style={{ backgroundColor: "#851616", color: "#fff", padding: "10px", borderRadius: "6px" }}>
          Save
        </button>

        {/* Filters */}
        <div style={{ marginTop: "30px", display: "flex", gap: "10px" }}>
          <select value={selectedDepartment} onChange={(e) => setSelectedDepartment(e.target.value)}>
            <option value="">Select Department</option>
            <option value="IT">IT</option>
            <option value="Math">Math</option>
          </select>
          <select value={selectedClass} onChange={(e) => setSelectedClass(e.target.value)}>
            <option value="">Select Class</option>
            <option value="Class A">Class A</option>
            <option value="Class B">Class B</option>
          </select>
          <select value={selectedGeneration} onChange={(e) => setSelectedGeneration(e.target.value)}>
            <option value="">Select Generation</option>
            <option value="Gen 1">Gen 1</option>
            <option value="Gen 2">Gen 2</option>
          </select>
        </div>

        {/* Filtered Users Table */}
        {filteredUsers.length > 0 && (
          <table style={{ marginTop: "20px", width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Gender</th>
                <th>Email</th>
                <th>Password</th>
                <th>Edit</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((u, idx) => (
                <tr key={u.id}>
                  <td>
                    <input value={u.name} onChange={(e) => updateUserField(idx, "name", e.target.value)} />
                  </td>
                  <td>
                    <select value={u.gender} onChange={(e) => updateUserField(idx, "gender", e.target.value)}>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                    </select>
                  </td>
                  <td>
                    <input value={u.email} onChange={(e) => updateUserField(idx, "email", e.target.value)} />
                  </td>
                  <td>
                    <input value={u.password} onChange={(e) => updateUserField(idx, "password", e.target.value)} />
                  </td>
                  <td>
                    <button onClick={() => saveUser(u)}>Save</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
