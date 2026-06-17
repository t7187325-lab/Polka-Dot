import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import adminService from "../../services/adminService";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const Dashboard = () => {
    const [ordersQuantity, setOrdersQuantity] = useState(0);
    const [usersQuantity, setUsersQuantity] = useState(0);
    const [productsQuantity, setProductsQuantity] = useState(0);
    const navigate = useNavigate();
    useEffect(() => {
        const fetchData = async () => {
            const orders = await adminService.getAllOrders();
            setOrdersQuantity(orders.length);
            const users = await adminService.getAllUsers();
            setUsersQuantity(users.length);
            const products = await adminService.getAllProducts();
            setProductsQuantity(products.length);
        };
        fetchData();
    }, []);


    return (
        <>
            <Navbar />
            <main className="admin-page">

                <h1 className="admin-title">
                    Admin Dashboard
                </h1>


                <div className="admin-stats">

                    <div className="admin-card">
                        <h2>סך הזמנות</h2>
                        <div className="admin-number">
                            {ordersQuantity}
                        </div>
                    </div>


                    <div className="admin-card">
                        <h2>סך משתמשים</h2>
                        <div className="admin-number">
                            {usersQuantity}
                        </div>
                    </div>


                    <div className="admin-card">
                        <h2>סך מוצרים</h2>
                        <div className="admin-number">
                            {productsQuantity}
                        </div>
                    </div>

                </div>


                <div className="admin-actions">

                    <button className="admin-btn"
                        onClick={() => navigate("/admin/products")}>
                        ניהול מוצרים
                    </button>

                    <button className="admin-btn"
                        onClick={() => navigate("/admin/orders")}>
                        ניהול הזמנות
                    </button>

                    <button className="admin-btn"
                        onClick={() => navigate("/admin/users")}>
                        ניהול משתמשים
                    </button>

                </div>


            </main>
            <Footer />
        </>)
}

export default Dashboard;