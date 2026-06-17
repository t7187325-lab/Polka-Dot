import { useState, useEffect } from "react";
import adminService from "../../services/adminService";
import BackButton from "../../components/BackButton";
import "../../index.css";

const CATEGORIES = ["שבת", "יום חול", "בייסיק"];
const SIZES = ["XXS", "XS", "S", "M", "L", "XL", "XXL"];
const emptyForm = { name: "", description: "", price: "", category: "שבת", discount_percent: "" };

export default function ManageProducts() {
    const [products, setProducts] = useState([]);
    const [form, setForm] = useState(emptyForm);
    const [editingId, setEditingId] = useState(null);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [newImageUrl, setNewImageUrl] = useState("");
    const [newImageMain, setNewImageMain] = useState(false);
    const [sizes, setSizes] = useState([]);
    const [colors, setColors] = useState([]);
    const [newColor, setNewColor] = useState({ color_name: "", color_hex: "" });
    const [message, setMessage] = useState("");

    const fetchProducts = async () => {
        const data = await adminService.getAllProducts();
        setProducts(data);
    };

    useEffect(() => { fetchProducts(); }, []);

    const showMessage = (text) => {
        setMessage(text);

        setTimeout(() => {
            setMessage("");
        }, 3000);
    };

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (editingId) {
                await adminService.updateProduct(editingId, form);
            } else {
                await adminService.createProduct(form);
            }

            showMessage("השינויים נשמרו בהצלחה ✅");

            setForm(emptyForm);
            setEditingId(null);
            fetchProducts();

        } catch (error) {
            showMessage("שגיאה בשמירת השינויים ❌");
        }
    };

    const handleEdit = (product) => {
        setEditingId(product.id);
        setForm({
            name: product.name,
            description: product.description || "",
            price: product.price,
            category: product.category,
            discount_percent: product.discount_percent || ""
        });
        setSelectedProduct(null);
    };

    const handleDelete = async (id) => {
        await adminService.deleteProduct(id);
        if (selectedProduct?.id === id) setSelectedProduct(null);
        fetchProducts();
        showMessage("המוצר נמחק בהצלחה ✅");
    };

    const handleManage = (product) => {
            console.log(product.images);

        setSelectedProduct(product);
        setSizes(product.sizes?.map(s => ({ size: s.size, stock: s.stock })) || []);
        setColors(product.colors?.map(c => ({ color_name: c.color_name, color_hex: c.color_hex || "" })) || []);
        setEditingId(null);
    };

    const handleAddImage = async () => {
        if (!newImageUrl.trim()) return;
        await adminService.addProductImage(selectedProduct.id, `/images/${newImageUrl.trim()}`, newImageMain);
        setNewImageUrl("");
        setNewImageMain(false);
        const updated = await adminService.getAllProducts();
        setProducts(updated);
        setSelectedProduct(updated.find(p => p.id === selectedProduct.id));
        showMessage("התמונה נוספה בהצלחה ✅");
    };

    const handleDeleteImage = async (imageId) => {
        await adminService.deleteProductImage(selectedProduct.id, imageId);
        const updated = await adminService.getAllProducts();
        setProducts(updated);
        setSelectedProduct(updated.find(p => p.id === selectedProduct.id));
        showMessage("התמונה נמחקה בהצלחה ✅");
    };

    const handleSaveSizes = async () => {
        const invalid = sizes.find(s => s.stock < 0 || s.stock === "" || isNaN(s.stock));
        if (invalid) return alert(`מלאי לא תקין למידה ${invalid.size}`);
        await adminService.setProductSizes(selectedProduct.id, sizes);
        showMessage("המידות נשמרו בהצלחה ✅");
    };

    const handleSaveColors = async () => {
        const invalid = colors.find(c => !c.color_name.trim());
        if (invalid) return alert("שם צבע לא יכול להיות ריק");
        const invalidHex = colors.find(c => c.color_hex && !/^#[0-9A-Fa-f]{6}$/.test(c.color_hex));
        if (invalidHex) return alert(`קוד hex לא תקין: ${invalidHex.color_hex} — פורמט נכון: #RRGGBB`);
        await adminService.setProductColors(selectedProduct.id, colors);
        showMessage("הצבעים נשמרו בהצלחה ✅");
    };

    const toggleSize = (size) => {
        setSizes(prev =>
            prev.find(s => s.size === size)
                ? prev.filter(s => s.size !== size)
                : [...prev, { size, stock: 0 }]
        );
    };

    const updateSizeStock = (size, stock) => {
        setSizes(prev => prev.map(s => s.size === size ? { ...s, stock: parseInt(stock) || 0 } : s));
    };

    return (
        <div className="admin-page">

            <div className="admin-header">
                <h1>Manage Products</h1>
                <BackButton />
            </div>

            {message && (
                <div className="success-message">
                    {message}
                </div>
            )}

            <form className="admin-form" onSubmit={handleSubmit}>
                <h2>{editingId ? "Edit Product" : "Add Product"}</h2>
                <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
                <input name="description" placeholder="Description" value={form.description} onChange={handleChange} />
                <input name="price" type="number" placeholder="Price" value={form.price} onChange={handleChange} required />
                <select name="category" value={form.category} onChange={handleChange}>
                    {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
                <input name="discount_percent" type="number" placeholder="Discount %" value={form.discount_percent} onChange={handleChange} />
                <button type="submit">{editingId ? "Update" : "Add"}</button>
                {editingId && <button type="button" onClick={() => { setEditingId(null); setForm(emptyForm); }}>Cancel</button>}
            </form>

            <table className="admin-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>Discount %</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map((p) => (
                        <tr key={p.id}>
                            <td>{p.id}</td>
                            <td>{p.name}</td>
                            <td>{p.category}</td>
                            <td>₪{p.price}</td>
                            <td>{p.discount_percent || "-"}</td>
                            <td>
                                <button className="admin-btn" onClick={() => handleEdit(p)}>
                                    Edit
                                </button>

                                <button className="admin-btn" onClick={() => handleManage(p)}>
                                    Manage
                                </button>

                                <button className="admin-btn delete-btn" onClick={() => handleDelete(p.id)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {selectedProduct && (
                <div className="product-management">
                    <h2>Managing: {selectedProduct.name}</h2>

                    <h3>Images</h3>
                    <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                        {selectedProduct.images?.map(img => (
                            <div key={img.id} style={{ textAlign: "center" }}>
                                <img src={img.image_url} alt="" style={{ width: 80, height: 80, objectFit: "cover" }} />
                                {img.is_main && <div><small>Main</small></div>}
                                <button onClick={() => handleDeleteImage(img.id)}>X</button>
                            </div>
                        ))}
                    </div>
                    <div style={{ marginTop: "0.5rem" }}>
                        <input placeholder="/images/filename.jpg" value={newImageUrl} onChange={e => setNewImageUrl(e.target.value)} style={{ width: 300 }} />
                        <label><input type="checkbox" checked={newImageMain} onChange={e => setNewImageMain(e.target.checked)} /> Main</label>
                        <button onClick={handleAddImage}>Add Image</button>
                    </div>

                    <h3>Sizes</h3>
                    <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                        {SIZES.map(size => {
                            const selected = sizes.find(s => s.size === size);
                            return (
                                <div key={size}>
                                    <label>
                                        <input type="checkbox" checked={!!selected} onChange={() => toggleSize(size)} />
                                        {size}
                                    </label>
                                    {selected && (
                                        <input type="number" placeholder="Stock" value={selected.stock} onChange={e => updateSizeStock(size, e.target.value)} style={{ width: 60 }} />
                                    )}
                                </div>
                            );
                        })}
                    </div>
                    <button onClick={handleSaveSizes}>Save Sizes</button>

                    <h3>Colors</h3>
                    <div>
                        {colors.map((c, i) => (
                            <div key={i} style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                                <span>{c.color_name}</span>
                                {c.color_hex && <span style={{ background: c.color_hex, width: 20, height: 20, display: "inline-block", border: "1px solid #ccc" }} />}
                                <button onClick={() => setColors(colors.filter((_, j) => j !== i))}>X</button>
                            </div>
                        ))}
                        <input placeholder="Color name" value={newColor.color_name} onChange={e => setNewColor({ ...newColor, color_name: e.target.value })} />
                        <input placeholder="#hex" value={newColor.color_hex} onChange={e => setNewColor({ ...newColor, color_hex: e.target.value })} style={{ width: 80 }} />
                        <button onClick={() => { if (newColor.color_name) { setColors([...colors, newColor]); setNewColor({ color_name: "", color_hex: "" }); } }}>Add Color</button>
                    </div>
                    <button onClick={handleSaveColors}>Save Colors</button>
                </div>
            )}
        </div>
    );
}

