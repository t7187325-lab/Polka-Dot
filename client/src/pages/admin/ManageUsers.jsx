import { useState, useEffect } from "react";
import adminService from "../../services/adminService";

export default function ManageUsers() {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        adminService.getAllUsers().then(setUsers).catch(console.error);
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm("למחוק משתמש זה?")) return;
        await adminService.deleteUser(id);
        setUsers(users.filter(u => u.id !== id));
    };

    return (
        <div className="admin-page">
            <h1 className="admin-title">Manage Users</h1>
            <div className="admin-table-card">
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(u => (
                            <tr key={u.id}>
                                <td>{u.full_name}</td>
                                <td>{u.email}</td>
                                <td><span className={`admin-role-badge ${u.role}`}>{u.role}</span></td>
                                <td>
                                    {u.role !== "admin" && (
                                        <button className="admin-btn-sm admin-btn-danger" onClick={() => handleDelete(u.id)}>Delete</button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
