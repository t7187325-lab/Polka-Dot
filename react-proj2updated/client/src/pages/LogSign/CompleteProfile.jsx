import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../../context/UserContext";

import axios from "axios";
import '../../styles/Auth.css';

function CompleteProfile() {
    const navigate = useNavigate();
    const { user, setUser, login } = useContext(UserContext);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");


//לעבור על הקוד!!!!הזה 
    useEffect(() => {
        if (!user) {
            navigate("/register");
        }
    }, [user, navigate]);

    useEffect(() => {
        const handlePopState = (e) => {
            e.preventDefault();
            window.history.pushState(null, null, window.location.pathname);
        };
        window.history.pushState(null, null, window.location.pathname);
        window.addEventListener('popstate', handlePopState);
        return () => {
            window.removeEventListener('popstate', handlePopState);
        };
    }, []);

    async function handleSubmit(e) {
        e.preventDefault();

        if (!name || !email) {
            setError("Please fill in all fields.");
            setSuccess("");
            return;
        }

        try {
            const updatedUser = { ...user, name, email, phone, address };
            const response = await axios.put(`http://localhost:3000/users/${user.id}`, updatedUser);
            if (response.status === 200) {
                login(updatedUser);
                setSuccess("Profile saved successfully!");
                setError("");
                setTimeout(() => {
                    navigate("/home");
                }, 1200);
            }
        } catch (err) {
            setError("Error saving profile. Try again.");
            setSuccess("");
        }
    }

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="auth-header">
                    <h2>Complete Profile</h2>
                </div>

                <form className="auth-form" onSubmit={handleSubmit}>
                    <input
                        placeholder="Name"
                        value={name}
                        onChange={e => setName(e.target.value)}
                    />
                    <input
                        placeholder="Email"
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                    />
                    <input
                        placeholder="Phone (optional)"
                        type="tel"
                        value={phone}
                        onChange={e => setPhone(e.target.value)}
                    />
                    <input
                        placeholder="Address (optional)"
                        value={address}
                        onChange={e => setAddress(e.target.value)}
                    />
                    <button type="submit">Save Profile</button>
                </form>

                <div className="auth-messages">
                    {error && <div className="error-message">{error}</div>}
                    {success && <div className="success-message">{success}</div>}
                </div>
            </div>
        </div>
    );
}

export default CompleteProfile;
