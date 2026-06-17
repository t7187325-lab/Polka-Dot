import { useState, useEffect } from "react";
import adminService from "../../services/adminService";
import BackButton from "../../components/BackButton";

const STATUSES = ["pending", "processing", "shipped", "delivered", "cancelled"];

export default function ManageOrders() {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        const fetchOrders = async () => {
            const data = await adminService.getAllOrders();
            setOrders(data);
        };
        fetchOrders();
    }, []);

    const handleStatusChange = async (id, status) => {
        await adminService.updateOrderStatus(id, status);
        setOrders(orders.map((o) => o.id === id ? { ...o, status } : o));
    };

    return (
        <div className="admin-page">

            <div className="admin-header">
                <h1>Manage Orders</h1>
                <BackButton />
            </div>
            <table className="admin-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>User ID</th>
                        <th>Total Price</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    {orders.map((o) => (
                        <tr key={o.id}>
                            <td>{o.id}</td>
                            <td>{o.user_id}</td>
                            <td>₪{o.total_price}</td>
                            <td>
                                <select
                                    value={o.status}
                                    onChange={(e) => handleStatusChange(o.id, e.target.value)}
                                >
                                    {STATUSES.map((s) => (
                                        <option key={s} value={s}>{s}</option>
                                    ))}
                                </select>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
