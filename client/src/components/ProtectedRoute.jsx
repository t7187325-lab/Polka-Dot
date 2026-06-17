import { Navigate, Outlet, Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";

const ProtectedRoute = ({ allowedRole }) => {
    const { user, loading } = useAuth();
    if (loading) return null;
    if (!user) {
        return <Navigate to="/login" replace />;
    }
    if (allowedRole && user.role !== allowedRole) {
        return (
            <div style={{ textAlign: "center", marginTop: "4rem" }}>
                <h2>אין לך הרשאה לצפות בדף זה</h2>
                <p>דף זה מיועד למנהלים בלבד.</p>
                <Link to="/">חזרה לדף הבית</Link>
            </div>
        );
    }
    return <Outlet />;
};

export default ProtectedRoute;