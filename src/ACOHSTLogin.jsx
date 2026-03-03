import React, { useState } from "react";
import "./ACOHSTLogin.css";

export default function ACOHSTLogin() {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      username: formData.username.trim(),
      password: formData.password,
    };

    try {
      const response = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      console.log("Login response:", result);

      if (!response.ok) {
        alert(result?.error || "Login failed");
        return;
      }

      if (result?.token) {
        localStorage.setItem("token", result.token);
        alert("Login successful!");
        window.location.href = "/dashboard";
      } else {
        alert("Invalid login credentials");
      }
    } catch (err) {
      console.error("Network error:", err);
      alert("Network error. Ensure backend is running at http://localhost:5000/");
    }
  };

  return (
    <>
      <hr />

      <div id="about"></div>
      <div id="contact"></div>
      <div id="home"></div>

      {/* BACKGROUND VIDEO */}
      <video autoPlay muted loop playsInline id="bgVideo">
        <source src="ww.mp4" type="video/mp4" />
      </video>

      {/* LOGIN FORM */}
      <form className="glass-card" onSubmit={handleSubmit}>
        <h3>Student Login Portal</h3>

        <label>Email or Phone No</label>
        <input
          type="text"
          name="username"
          value={formData.username}
          onChange={handleChange}
          required
          placeholder="Email or Phone Number"
        />
        <br />

        <label>Password</label>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          required
          placeholder="Enter Password"
        />
        <br />

        <div>
          <button
            type="submit"
            style={{
              width: 100,
              height: 45,
              color: "whitesmoke",
              background: "navy",
            }}
          >
            Login
          </button>

          <button
            type="button"
            style={{
              width: 100,
              height: 45,
              color: "whitesmoke",
              background: "navy",
              marginLeft: "10px",
            }}
            onClick={() => (window.location.href = "/Signup")}
          >
            Sign Up
          </button>
        </div>
      </form>
    </>
  );
}
