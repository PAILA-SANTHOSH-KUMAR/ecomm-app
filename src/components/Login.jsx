import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";


function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const [role, setRole] = useState("user");

  // const handleLogin = () => {
  //   // Simple validation (you can connect DB later)
  //   if (username === "santhosh" && password === "123") {
  //     localStorage.setItem("isLoggedIn", "true");
  //   localStorage.setItem("username", username);  
  //     navigate("/products");
  //   } else {
  //     alert("Invalid username or password");
  //   }
  // };


const handleLogin = () => {
  if (role === "admin") {
    // Hardcoded admin credentials
    if (username === "admin" && password === "admin123") {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("role", "admin");
      navigate("/admin");
    } else {
      alert("Invalid Admin Credentials");
    }
  } else {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const validUser = users.find(
      (u) => u.username === username && u.password === password
    );

    if (validUser) {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("role", "user");
      navigate("/products1");
    } else {
      alert("Invalid username or password");
    }
  }
};

    return (
    <>
      <div className="login-wrapper">
        <div className="login-card">
          <h2>Welcome Back </h2>
          <p className="login-subtitle">Please login to continue</p>

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>

          <button onClick={handleLogin}>Login</button>

          <p>
            New User? <Link to="/signup">Register here</Link>
          </p>
        </div>
      </div>
    </>
  );
}


export default Login;