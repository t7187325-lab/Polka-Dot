
import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import '../styles/Info.css';

function Info({ onClose }) {
  const { user } = useContext(UserContext);

  if (!user) return null;

  // Create first letter for avatar
  const getInitial = (name) => {
    return name ? name.charAt(0).toUpperCase() : user.username.charAt(0).toUpperCase();
  };

  return (
    <div className="info-container">
      {onClose && (
        <button className="info-close-btn" onClick={onClose}>
          ×
        </button>
      )}
      
      <div className="info-header">
        <div className="info-avatar">
          {getInitial(user.name)}
        </div>
        <h3>User Profile</h3>
      </div>

      <div className="info-content">
        <div className="info-item">
          <span className="info-label">Username</span>
          <span className="info-value">{user.username}</span>
        </div>
        
        {user.name && (
          <div className="info-item">
            <span className="info-label">Full Name</span>
            <span className="info-value">{user.name}</span>
          </div>
        )}
        
        {user.email && (
          <div className="info-item">
            <span className="info-label">Email</span>
            <span className="info-value">{user.email}</span>
          </div>
        )}
        
        {user.phone && (
          <div className="info-item">
            <span className="info-label">Phone</span>
            <span className="info-value">{user.phone}</span>
          </div>
        )}
        
        {user.address && (
          <div className="info-item">
            <span className="info-label">Address</span>
            <span className="info-value">{user.address}</span>
          </div>
        )}
        
        <div className="info-item">
          <span className="info-label">User ID</span>
          <span className="info-value">#{user.id}</span>
        </div>
      </div>
    </div>
  );
}

export default Info;
