import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { UserContext } from "../UserContext";
import '../styles/BackToHomeButton.css';

function BackToHomeButton() {
  const navigate = useNavigate();
  const { user } = useContext(UserContext);

  return (
    <button className="back-to-home-btn" onClick={() => navigate(`/users/${user?.id}`)}>
      Back To Home Page
    </button>
  );
}

export default BackToHomeButton;
