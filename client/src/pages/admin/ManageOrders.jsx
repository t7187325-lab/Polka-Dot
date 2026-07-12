import { useState, useEffect } from "react";
import adminService from "../../services/adminService";

const STATUSES = ["pending", "processing", "shipped", "delivered", "cancelled"];

export default function ManageOrders() {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        adminService.getAllOrders().then(setOrders).catch(console.error);
    }, []);

    const handleStatusChange = async (id, status) => {
        await adminService.updateOrderStatus(id, status);
        setOrders(orders.map(o => o.id === id ? { ...o, status } : o));
    };

    return (
        <div className="admin-page">
            <h1 className="admin-title">Manage Orders</h1>
            <div className="admin-table-card">
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Order #</th>
                            <th>User ID</th>
                            <th>Total</th>
                            <th>Date</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map(o => (
                            <tr key={o.id}>
                                <td>#{o.id}</td>
                                <td>{o.user_id}</td>
                                <td>₪{Number(o.total_price).toFixed(2)}</td>
                                <td>{new Date(o.created_at).toLocaleDateString()}</td>
                                <td>
                                    <select
                                        className="admin-status-select"
                                        value={o.status}
                                        onChange={e => handleStatusChange(o.id, e.target.value)}
                                    >
                                        {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                                    </select>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
