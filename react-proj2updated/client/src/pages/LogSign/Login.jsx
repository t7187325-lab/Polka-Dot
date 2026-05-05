import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../../context/UserContext";
import axios from "axios";
import '../../styles/Auth.css';

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login } = useContext(UserContext);

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const response = await axios.get("http://localhost:3000/users");
      const users = response.data;
      const user = users.find(
        u => u.username === username && u.website === password
      );

      if (!user) {
        setError("Invalid username or password");
        return;
      }

      login(user);
      navigate("/home");

    } catch (err) {
      console.error(err);
      setError("Unable to connect to server");
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h2>Login</h2>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <input
            placeholder="Username"
            value={username}
            onChange={e => setUsername(e.target.value)}
          />

          <input
            placeholder="Password"
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />

          <button type="submit">Login</button>
        </form>

        <div className="auth-messages">
          {error && <div className="error-message">{error}</div>}
        </div>

        <div className="auth-link">
          <p>Don't have an account? <a href="#" onClick={(e) => { e.preventDefault(); navigate("/register"); }}>Sign up here</a></p>
        </div>
      </div>
    </div>
  );
}

export default Login;
