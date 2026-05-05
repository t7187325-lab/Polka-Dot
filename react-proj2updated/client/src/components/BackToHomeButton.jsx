import { useNavigate } from "react-router-dom";
import '../styles/BackToHomeButton.css';

function BackToHomeButton() {
  const navigate = useNavigate();

  return (
    <button className="back-to-home-btn" onClick={() => navigate("/home")}>
      Back To Home Page
    </button>
  );
}

export default BackToHomeButton;
