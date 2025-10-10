import React, { useState } from "react";
import axios from "axios";
import { useUser } from "../context/UserContext";
import "../styles/Register.css";

const Register = () => {
  const { login } = useUser();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post("http://localhost:5000/api/users/register", { name, email, password });
      login(data);
      alert("Registration successful!");
    } catch (error) {
      alert(error.response.data.message || "Registration failed");
    }
  };

  return (
  <div className="register-container">
    <form onSubmit={handleSubmit}>
      <h2>Register</h2>
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <button type="submit">Register</button>
    </form>
    <div className="register-footer">
      Already have an account? <a href="/login">Login</a>
    </div>
  </div>
);
};

export default Register;
