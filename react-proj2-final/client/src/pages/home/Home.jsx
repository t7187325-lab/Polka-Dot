import { useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../../UserContext";
import Info from "../../components/Info";
import '../../styles/Home.css';

function Home() {
    const { user, logout } = useContext(UserContext);
    const navigate = useNavigate();
    const [showInfo, setShowInfo] = useState(false);

    useEffect(() => {
        if (!user) {
            navigate("/login", { replace: true });
        }
    }, [user, navigate]);

    const handleLogout = () => {
        logout();
        window.history.replaceState(null, '', '/login');
        navigate("/login", { replace: true });
        setTimeout(() => {
            window.history.pushState(null, '', '/login');
        }, 0);
    };

    if (!user) return null;

    return (
        <div className="home-container">
            <div className="home-content">
                <div className="home-header">
                    <h1>Home</h1>
                    <h2>Hi {user.username}</h2>
                </div>

                <div className="home-nav">
                    <div className="nav-buttons">
                        <button className="nav-button info-btn" onClick={() => setShowInfo(prev => !prev)}>Info</button>
                        <button className="nav-button todos-btn" onClick={() => navigate(`/users/${user.id}/todos`)}>Todos</button>
                        <button className="nav-button posts-btn" onClick={() => navigate(`/users/${user.id}/posts`)}>Posts</button>
                        <button className="nav-button albums-btn" onClick={() => navigate(`/users/${user.id}/albums`)}>Albums</button>
                    </div>
                    
                    <div className="logout-section">
                        <button className="logout-btn" onClick={handleLogout}>Logout</button>
                    </div>
                </div>

                {showInfo && (
                    <div className="info-overlay" onClick={() => setShowInfo(false)}>
                        <div onClick={(e) => e.stopPropagation()}>
                            <Info onClose={() => setShowInfo(false)} />
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Home;