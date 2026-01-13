import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/usersService";

export default function LoginPage(){
  const [form, setForm] = useState({ email: "", password: ""});
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await loginUser(form);
      navigate("/products");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h1>Login</h1>

      {error && <div style={{ color: "red", marginBottom: "10px" }}>{error}</div>}

      <form className="form" onSubmit={handleSubmit}>
        <div className="form-row">
          <label>Email</label>
          <input name="email" value={form.email} onChange={handleChange} />
        </div>

        <div className="form-row">
          <label>Password</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
          />
        </div>

        <button type="submit">Login</button>
      </form>
    </div>
  );
}
