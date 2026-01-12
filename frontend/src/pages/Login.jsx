import { useState } from "react";
import api from "../api/axios";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/auth/login", { email, password });

      // 🔴 Save token
      localStorage.setItem("token", res.data.token);

      // 🔴 Redirect to dashboard
      window.location.href = "/dashboard";

    } catch (err) {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: "100vh" }}>
      <div className="card shadow" style={{ width: "350px" }}>
        <div className="card-body">

          <h3 className="text-center mb-4">Login</h3>

          <form onSubmit={handleLogin}>

            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-control"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary w-100">
              Login
            </button>

          </form>

          <p className="text-center mt-3">
            New user?{" "}
            <a href="/register" className="text-decoration-none">
              Register
            </a>
          </p>

        </div>
      </div>
    </div>
  );
};

export default Login;
