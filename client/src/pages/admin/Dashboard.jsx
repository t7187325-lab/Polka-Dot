import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import adminService from "../../services/adminService";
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
            <h1>Admin Dashboard</h1>
            <h2>סך הזמנות</h2>
            <h2>{ordersQuantity}</h2>
            <h2>סך משתמשים</h2>
            <h2>{usersQuantity}</h2>
            <h2>סך מוצרים</h2>
            <h2>{productsQuantity}</h2>
            <button onClick={() => navigate("/admin/products")}>נהל מוצרים</button>
            <button onClick={() => navigate("/admin/orders")}>נהל הזמנות</button>
            <button onClick={() => navigate("/admin/users")}>נהל משתמשים</button>



        </>)
}

export default Dashboard;