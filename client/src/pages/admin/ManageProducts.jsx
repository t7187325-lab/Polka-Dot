import { useState, useEffect } from "react";
import adminService from "../../services/adminService";

const emptyForm = { title: "", description: "", price: "", discount_percent: "" };

export default function ManageProducts() {
    const [products, setProducts] = useState([]);
    const [form, setForm] = useState(emptyForm);
    const [editingId, setEditingId] = useState(null);

    const fetchProducts = async () => {
        const data = await adminService.getAllProducts();
        setProducts(data);
    };

    useEffect(() => { fetchProducts(); }, []);

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (editingId) {
            await adminService.updateProduct(editingId, form);
        } else {
            await adminService.createProduct(form);
        }
        setForm(emptyForm);
        setEditingId(null);
        fetchProducts();
    };

    const handleEdit = (product) => {
        setEditingId(product.id);
        setForm({
            title: product.title,
            description: product.description || "",
            price: product.price,
            discount_percent: product.discount_percent || ""
        });
    };

    const handleDelete = async (id) => {
        await adminService.deleteProduct(id);
        fetchProducts();
    };

    return (
        <div>
            <h1>Manage Products</h1>

            <form onSubmit={handleSubmit}>
                <h2>{editingId ? "Edit Product" : "Add Product"}</h2>
                <input name="title" placeholder="Title" value={form.title} onChange={handleChange} required />
                <input name="description" placeholder="Description" value={form.description} onChange={handleChange} />
                <input name="price" type="number" placeholder="Price" value={form.price} onChange={handleChange} required />
                <input name="discount_percent" type="number" placeholder="Discount %" value={form.discount_percent} onChange={handleChange} />
                <button type="submit">{editingId ? "Update" : "Add"}</button>
                {editingId && <button type="button" onClick={() => { setEditingId(null); setForm(emptyForm); }}>Cancel</button>}
            </form>

            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Title</th>
                        <th>Price</th>
                        <th>Discount %</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map((p) => (
                        <tr key={p.id}>
                            <td>{p.id}</td>
                            <td>{p.title}</td>
                            <td>₪{p.price}</td>
                            <td>{p.discount_percent || "-"}</td>
                            <td>
                                <button onClick={() => handleEdit(p)}>Edit</button>
                                <button onClick={() => handleDelete(p.id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
