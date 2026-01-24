import React, { useState } from "react";
import "./ACOHSTSignup.css"; 

export default function ACOHSTSignup() {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    phone_number: "",
    dob: "",
    country: "",
    lga: "",
    email: "",
    password: "",
    confirm_password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirm_password) {
      alert("Passwords do not match");
      return;
    }

    const data = {
      first_name: formData.first_name.trim(),
      last_name: formData.last_name.trim(),
      phone: formData.phone_number.trim(),
      dob: formData.dob,
      country: formData.country,
      lga: formData.lga,
      email: formData.email.trim(),
      password: formData.password,
    };

    try {
      const response = await fetch("http://localhost:5000/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      console.log("Signup response:", result);

      if (!response.ok) {
        alert(result?.error || result?.message || "Signup failed");
        return;
      }

      // AUTO LOGIN
      const loginResponse = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: data.email,
          password: data.password,
        }),
      });

      const loginResult = await loginResponse.json();
      console.log("Login response:", loginResult);

      if (loginResult?.token) {
        localStorage.setItem("token", loginResult.token);
        alert("Signup successful! Redirecting...");
        window.location.href = "/dashboard";
      } else {
        alert("Signup successful, but auto-login failed.");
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
        <source src="ww.mp4" type="video/mp4"/>
      </video>

      {/* SIGNUP FORM */}
      <form id="signupForm" className="glass-card" onSubmit={handleSubmit}>
        <h3>Student's Portal</h3>

        <label>First Name</label>
        <input type="text" name="first_name" value={formData.first_name} onChange={handleChange} required placeholder="First Name" />
        <br/>
        <label>Last Name</label>
        <input type="text" name="last_name" value={formData.last_name} onChange={handleChange} required placeholder="Last Name"/>
        <br/>
        <label>Phone No</label>
        <input type="tel" name="phone_number" value={formData.phone_number} onChange={handleChange} required placeholder="Phone Number"/>
        <br/>
        <label>Date of Birth</label>
        <input type="date" name="dob" value={formData.dob} onChange={handleChange} required />
        <br/>
        <label>Country</label>
        <select name="country" value={formData.country} onChange={handleChange} required>
          <option value="">--Select Your Country</option>
          <option value="Ghana">Ghana</option>
          <option value="Togo">Togo</option>
          <option value="Benin">Benin</option>
          <option value="Nigeria">Nigeria</option>
          <option value="France">France</option>
          <option value="USA">USA</option>
        </select><br/>

        <label>L.G.A</label>
        <select name="lga" value={formData.lga} onChange={handleChange}>
          <option value="">--Select Your Local Government</option>
          <option value="Otukpo">Otukpo</option>
          <option value="Naka">Naka</option>
          <option value="Makurdi">Makurdi</option>
          <option value="Ohimini">Ohimini</option>
          <option value="Agatu">Agatu</option>
          <option value="Obi">Obi</option>
        </select><br/>

        <label>Email</label>
        <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email Address"/>
        <br/>
        <label>Password</label>
        <input type="password" name="password" value={formData.password} onChange={handleChange} required placeholder="Password"/>
        <br/>
        {/* <label>Confirm Password</label>
        <input type="password" name="confirm_password" value={formData.confirm_password} onChange={handleChange} required />
        <br/> */}
        <div>
          <button type="submit" style={{ width: 70, height: 45,color:"whitesmoke",background:"navy" }}>SignUp</button>

          {/* <button
            type="button"
            style={{ width: 70, height: 45,color:"whitesmoke",background:"navy" }}
            onClick={() => (window.location.href = "/Login.html")}
          >
            Login
          </button> */}
       <button
  type="button"
  style={{ width: 70, height: 45, color: "whitesmoke", background: "navy" }}
  onClick={() => (window.location.href = "/Login.html")}
>
  Login
</button>
        </div>
      </form>
    </>
  );
}
