import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { UserContext } from "../../context/UserContext";
import '../../styles/Auth.css';

function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [verify, setVerify] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitted, setSubmitted] = useState(false); 
  const navigate = useNavigate();

  const { login} = useContext(UserContext);

  async function handleSubmit(e) {
    e.preventDefault();

    if (!username || !password || !verify) {
      setError("Please fill in all fields.");
      setSuccess("");
      return;
    }

    if (password !== verify) {
      setError("The passwords do not match.");
      setSuccess("");
      return;
    }

    try {
      const response = await axios.get(`http://localhost:3000/users?username=${username}`);
      if (response.data.length > 0) {
        setError("Username already exists");
        setSuccess("");
        return;
      }

      const newUser = { username, password };
      const createdUserResponse = await axios.post("http://localhost:3000/users", newUser);
      if (createdUserResponse.status === 201) {
        login(createdUserResponse.data);
        setSuccess("User created! Please complete your profile.");
        setError("");
        setSubmitted(true); 
        setTimeout(() => {
          navigate("/complete-profile");
        }, 1200);
      }
    } catch (err) {
      setError("Error creating user. Try again.");
      setSuccess("");
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h2>Sign Up</h2>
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
          <input
            placeholder="Verify Password"
            type="password"
            value={verify}
            onChange={e => setVerify(e.target.value)}
          />
          <button type="submit">Sign Up</button>
        </form>

        <div className="auth-messages">
          {error && <div className="error-message">{error}</div>}
          {success && <div className="success-message">{success}</div>}
        </div>

        {!submitted && (
          <div className="auth-link">
            <p>Already have an account? <a href="#" onClick={(e) => { e.preventDefault(); navigate("/login"); }}>Login here</a></p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Register;
