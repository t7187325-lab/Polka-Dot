import { Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import useCart from "../hooks/useCart";

const Navbar = () => {
    const { user, logoutUser } = useAuth();
    const { cartItems } = useCart();
    const navigate = useNavigate();

    const handleLogout = () => {
        logoutUser();
        navigate("/");
    };

    return (
        <nav className="navbar">
            <div className="nav-container">
                <Link to={user?.role === "admin" ? "/admin" : "/"} className="nav-logo">
                    Polka Dot
                </Link>
                <ul className="nav-menu">
                    {user?.role === "admin" ? (
                        <>
                            <li className="nav-item">
                                <Link to="/admin" className="nav-link">Dashboard</Link>
                            </li>
                            <li className="nav-item">
                                <Link to="/admin/products" className="nav-link">Products</Link>
                            </li>
                            <li className="nav-item">
                                <Link to="/admin/orders" className="nav-link">Orders</Link>
                            </li>
                            <li className="nav-item">
                                <Link to="/admin/users" className="nav-link">Users</Link>
                            </li>
                            <li className="nav-item">
                                <button onClick={handleLogout} className="nav-link button-link">Logout</button>
                            </li>
                        </>
                    ) : (
                        <>
                            <li className="nav-item">
                                <Link to="/" className="nav-link">Home</Link>
                            </li>
                            <li className="nav-item">
                                <Link to="/shop" className="nav-link">Shop</Link>
                            </li>
                            {user ? (
                                <>
                                    <li className="nav-item">
                                        <Link to="/account" className="nav-link">Profile</Link>
                                    </li>
                                    <li className="nav-item">
                                        <Link to="/cart" className="nav-link">Cart ({cartItems.length})</Link>
                                    </li>
                                    <li className="nav-item">
                                        <button onClick={handleLogout} className="nav-link button-link">Logout</button>
                                    </li>
                                </>
                            ) : (
                                <>
                                    <li className="nav-item">
                                        <Link to="/login" className="nav-link">Login</Link>
                                    </li>
                                    <li className="nav-item">
                                        <Link to="/register" className="nav-link">Register</Link>
                                    </li>
                                </>
                            )}
                        </>
                    )}
                </ul>
            </div>
        </nav>
    );
}

export default Navbar;
