import { useState, useEffect } from "react";
import adminService from "../../services/adminService";
import BackButton from "../../components/BackButton";

export default function ManageUsers() {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        const fetchUsers = async () => {
            const data = await adminService.getAllUsers();
            setUsers(data);
        };
        fetchUsers();
    }, []);

    const handleDelete = async (id) => {
        await adminService.deleteUser(id);
        setUsers(users.filter((u) => u.id !== id));
    };

    return (
        <div className="admin-page">

            <div className="admin-header">
                <h1>Manage Users</h1>
                <BackButton />
            </div>


            <table className="admin-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Full Name</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((u) => (
                        <tr key={u.id}>
                            <td>{u.id}</td>
                            <td>{u.full_name}</td>
                            <td>{u.email}</td>
                            <td>{u.role}</td>
                            <td>
                                <button
                                    className="delete-btn"
                                    onClick={() => handleDelete(u.id)}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
