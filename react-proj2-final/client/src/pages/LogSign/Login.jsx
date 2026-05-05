import { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../../UserContext";
import useResource from "../../useResource";
import '../../styles/Auth.css';

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [localError, setLocalError] = useState("");
  const navigate = useNavigate();

  const { user: loggedInUser, login } = useContext(UserContext);

  const { data: users, error: serverError } = useResource({
    resource: "users",
    filterByUserId: false,
    requireAuth: false
  });

  useEffect(() => {
    if (loggedInUser) {
      navigate(`/users/${loggedInUser.id}`, { replace: true });
    }
  }, [loggedInUser, navigate]);

  async function handleSubmit(e) {
    e.preventDefault();
    const foundUser = users.find(
      u => u.username === username && u.website === password
    );
    if (!foundUser) {
      setLocalError("Invalid username or password");
      return;
    }
    const { website, ...safeUser } = foundUser;
    login(safeUser);
    navigate(`/users/${foundUser.id}`);
  }


  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header"><h2>Login</h2></div>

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
          {(localError || serverError) && (
            <div className="error-message">{localError || serverError}</div>
          )}
        </div>

        <div className="auth-link">
          <p>Don't have an account? <a href="#" onClick={(e) => { e.preventDefault(); navigate("/register"); }}>Sign up here</a></p>
        </div>
      </div>
    </div>
  );
}

export default Login;
