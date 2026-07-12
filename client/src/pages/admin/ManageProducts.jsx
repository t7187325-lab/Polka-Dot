import { useState, useEffect } from "react";
import adminService from "../../services/adminService";

const normalizeImageUrl = (url) => {
    if (!url) return null;
    const filename = url.replace(/\\/g, '/').split('/').filter(Boolean).pop();
    return `/images/${filename}`;
};

const CATEGORIES = ["שבת", "יום חול", "בייסיק"];
const SIZES = ["XXS", "XS", "S", "M", "L", "XL", "XXL"];
const PRESET_COLORS = [
    { color_name: "שחור", color_hex: "#1a1a1a" },
    { color_name: "לבן", color_hex: "#ffffff" },
    { color_name: "אפור", color_hex: "#9e9e9e" },
    { color_name: "נייבי", color_hex: "#1a237e" },
    { color_name: "כחול", color_hex: "#1565c0" },
    { color_name: "תכלת", color_hex: "#81d4fa" },
    { color_name: "ירוק", color_hex: "#2e7d32" },
    { color_name: "זית", color_hex: "#827717" },
    { color_name: "אדום", color_hex: "#c62828" },
    { color_name: "בורדו", color_hex: "#7b2333" },
    { color_name: "ורוד", color_hex: "#f48fb1" },
    { color_name: "סגול", color_hex: "#7b1fa2" },
    { color_name: "חום", color_hex: "#5d4037" },
    { color_name: "בז'", color_hex: "#d7ccc8" },
    { color_name: "קמל", color_hex: "#c8a96e" },
    { color_name: "כתום", color_hex: "#e65100" },
    { color_name: "צהוב", color_hex: "#f9a825" },
];
const emptyForm = { name: "", description: "", price: "", category: "שבת", discount_percent: "" };

export default function ManageProducts() {
    const [products, setProducts] = useState([]);
    const [form, setForm] = useState(emptyForm);
    const [editingId, setEditingId] = useState(null);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [newImageUrl, setNewImageUrl] = useState("");
    const [newImageMain, setNewImageMain] = useState(false);
    const [newImageColor, setNewImageColor] = useState("");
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
        setTimeout(() => setMessage(""), 3000);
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
            setForm(emptyForm);
            setEditingId(null);
            await fetchProducts();
            showMessage("השינויים נשמרו בהצלחה ✓");
        } catch {
            showMessage("שגיאה בשמירת השינויים");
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
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleDelete = async (id) => {
        if (!window.confirm("למחוק מוצר זה?")) return;
        await adminService.deleteProduct(id);
        if (selectedProduct?.id === id) setSelectedProduct(null);
        fetchProducts();
        showMessage("המוצר נמחק ✓");
    };

    const handleManage = (product) => {
        setSelectedProduct(product);
        setSizes(product.sizes?.map(s => ({ size: s.size, stock: s.stock, color_name: s.color_name || null })) || []);
        setColors(product.colors?.map(c => ({ color_name: c.color_name, color_hex: c.color_hex || "" })) || []);
        setEditingId(null);
    };

    const [managingSizesFor, setManagingSizesFor] = useState(null);

    const handleAddImage = async () => {
        if (!newImageUrl.trim()) return;
        await adminService.addProductImage(selectedProduct.id, `/images/${newImageUrl.trim()}`, newImageMain, newImageColor || null);
        setNewImageUrl("");
        setNewImageMain(false);
        setNewImageColor("");
        const updated = await adminService.getAllProducts();
        setProducts(updated);
        setSelectedProduct(updated.find(p => p.id === selectedProduct.id));
        showMessage("התמונה נוספה ✓");
    };

    const handleDeleteImage = async (imageId) => {
        await adminService.deleteProductImage(selectedProduct.id, imageId);
        const updated = await adminService.getAllProducts();
        setProducts(updated);
        setSelectedProduct(updated.find(p => p.id === selectedProduct.id));
        showMessage("התמונה נמחקה ✓");
    };

    const refreshSelected = async () => {
        const updated = await adminService.getAllProducts();
        setProducts(updated);
        return updated.find(p => p.id === selectedProduct.id);
    };

    const handleSaveSizes = async () => {
        const invalid = sizes.find(s => s.stock < 0 || s.stock === "" || isNaN(s.stock));
        if (invalid) return showMessage(`מלאי לא תקין למידה ${invalid.size}`);
        await adminService.setProductSizes(selectedProduct.id, sizes);
        const updatedProduct = await refreshSelected();
        setSizes(updatedProduct.sizes?.map(s => ({ size: s.size, stock: s.stock, color_name: s.color_name || null })) || []);
        showMessage("המידות נשמרו ✓");
    };

    const handleSaveColors = async () => {
        const invalid = colors.find(c => !c.color_name.trim());
        if (invalid) return showMessage("שם צבע לא יכול להיות ריק");
        const invalidHex = colors.find(c => c.color_hex && !/^#[0-9A-Fa-f]{6}$/.test(c.color_hex));
        if (invalidHex) return showMessage(`קוד hex לא תקין: ${invalidHex.color_hex}`);
        await adminService.setProductColors(selectedProduct.id, colors);
        const updatedProduct = await refreshSelected();
        setColors(updatedProduct.colors?.map(c => ({ color_name: c.color_name, color_hex: c.color_hex || "" })) || []);
        showMessage("הצבעים נשמרו ✓");
    };

    const toggleSize = (size, colorName) => {
        setSizes(prev =>
            prev.find(s => s.size === size && s.color_name === colorName)
                ? prev.filter(s => !(s.size === size && s.color_name === colorName))
                : [...prev, { size, stock: 0, color_name: colorName }]
        );
    };

    const updateSizeStock = (size, colorName, stock) => {
        setSizes(prev => prev.map(s =>
            s.size === size && s.color_name === colorName ? { ...s, stock: parseInt(stock) || 0 } : s
        ));
    };

    return (
        <div className="admin-page">
            <h1 className="admin-title">Manage Products</h1>

            {message && <div className="admin-message">{message}</div>}

            <div className="admin-form-card">
                <h2>{editingId ? "Edit Product" : "Add Product"}</h2>
                <form className="admin-form" onSubmit={handleSubmit}>
                    <div className="admin-form-grid">
                        <div className="admin-field">
                            <label>Name</label>
                            <input name="name" placeholder="Product name" value={form.name} onChange={handleChange} required />
                        </div>
                        <div className="admin-field">
                            <label>Category</label>
                            <select name="category" value={form.category} onChange={handleChange}>
                                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>
                        <div className="admin-field">
                            <label>Price (₪)</label>
                            <input name="price" type="number" placeholder="0" value={form.price} onChange={handleChange} required />
                        </div>
                        <div className="admin-field">
                            <label>Discount %</label>
                            <input name="discount_percent" type="number" placeholder="0" value={form.discount_percent} onChange={handleChange} />
                        </div>
                        <div className="admin-field admin-field-full">
                            <label>Description</label>
                            <input name="description" placeholder="Description" value={form.description} onChange={handleChange} />
                        </div>
                    </div>
                    <div className="admin-form-actions">
                        <button type="submit" className="admin-btn">{editingId ? "Update" : "Add Product"}</button>
                        {editingId && <button type="button" className="admin-btn-outline" onClick={() => { setEditingId(null); setForm(emptyForm); }}>Cancel</button>}
                    </div>
                </form>
            </div>

            <div className="admin-table-card">
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Category</th>
                            <th>Price</th>
                            <th>Discount</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map(p => (
                            <tr key={p.id} className={selectedProduct?.id === p.id ? "active-row" : ""}>
                                <td>{p.name}</td>
                                <td>{p.category}</td>
                                <td>₪{p.price}</td>
                                <td>{p.discount_percent ? `${p.discount_percent}%` : "—"}</td>
                                <td className="admin-actions-cell">
                                    <button className="admin-btn-sm" onClick={() => handleEdit(p)}>Edit</button>
                                    <button className="admin-btn-sm" onClick={() => handleManage(p)}>Manage</button>
                                    <button className="admin-btn-sm admin-btn-danger" onClick={() => handleDelete(p.id)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {selectedProduct && (
                <div className="admin-manage-card">
                    <h2>Managing: {selectedProduct.name}</h2>

                    <div className="admin-section">
                        <h3>Images</h3>
                        <div className="admin-images-grid">
                            {selectedProduct.images?.length === 0 && <p style={{fontSize:"0.85rem",color:"var(--text-light)"}}>אין תמונות</p>}
                            {selectedProduct.images?.map(img => (
                                <div key={img.id} className="admin-image-item">
                                    <img src={normalizeImageUrl(img.image_url)} alt="" />
                                    <div style={{display:"flex",gap:"0.3rem",alignItems:"center"}}>
                                        {img.is_main && <span className="admin-badge">Main</span>}
                                        <span style={{fontSize:"0.7rem",color:"var(--text-light)",wordBreak:"break-all",maxWidth:80}}>{img.image_url.replace(/.*[\/\\]/,"")}</span>
                                    </div>
                                    <button className="admin-btn-sm admin-btn-danger" onClick={() => handleDeleteImage(img.id)}>Remove</button>
                                </div>
                            ))}
                        </div>
                        <div className="admin-add-image">
                            <input placeholder="filename.jpg" value={newImageUrl} onChange={e => setNewImageUrl(e.target.value)} />
                            {colors.length > 0 && (
                                <select value={newImageColor} onChange={e => setNewImageColor(e.target.value)} style={{padding:"0.5rem",border:"1px solid var(--cream-dark)",borderRadius:"var(--radius-sm)",fontFamily:"Lato",fontSize:"0.85rem"}}>
                                    <option value="">כל הצבעים</option>
                                    {colors.map(c => <option key={c.color_name} value={c.color_name}>{c.color_name}</option>)}
                                </select>
                            )}
                            <label className="admin-checkbox-label">
                                <input type="checkbox" checked={newImageMain} onChange={e => setNewImageMain(e.target.checked)} />
                                Main image
                            </label>
                            <button className="admin-btn-sm" onClick={handleAddImage}>Add</button>
                        </div>
                        {newImageUrl && (
                            <div style={{marginTop:"0.5rem"}}>
                                <p style={{fontSize:"0.75rem",color:"var(--text-light)",marginBottom:"0.3rem"}}>Preview:</p>
                                <img src={normalizeImageUrl(`images/${newImageUrl}`)} alt="preview" style={{width:80,height:80,objectFit:"cover",borderRadius:"var(--radius-sm)",border:"1px solid var(--cream-dark)"}} />
                            </div>
                        )}
                    </div>

                    <div className="admin-section">
                        <h3>Sizes & Stock</h3>
                        {colors.length === 0 ? (
                            <div className="admin-sizes-grid">
                                {SIZES.map(size => {
                                    const selected = sizes.find(s => s.size === size && !s.color_name);
                                    return (
                                        <div key={size} className={`admin-size-item ${selected ? "active" : ""}`}>
                                            <label className="admin-checkbox-label">
                                                <input type="checkbox" checked={!!selected} onChange={() => toggleSize(size, null)} />
                                                {size}
                                            </label>
                                            {selected && (
                                                <input type="number" value={selected.stock} onChange={e => updateSizeStock(size, null, e.target.value)} placeholder="Stock" min="0" />
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        ) : (
                            <>
                                <div style={{display:"flex",gap:"0.5rem",flexWrap:"wrap",marginBottom:"1rem"}}>
                                    {colors.map(c => (
                                        <button key={c.color_name} type="button"
                                            className={`admin-preset-color-btn ${managingSizesFor === c.color_name ? "selected" : ""}`}
                                            onClick={() => setManagingSizesFor(c.color_name)}>
                                            {c.color_hex && <span className="admin-color-swatch" style={{background: c.color_hex}} />}
                                            {c.color_name}
                                        </button>
                                    ))}
                                </div>
                                {!managingSizesFor && <p style={{fontSize:"0.85rem",color:"var(--text-light)",marginBottom:"1rem"}}>בחר צבע לעריכת המידות שלו</p>}
                                {managingSizesFor && (
                                    <div className="admin-sizes-grid">
                                        {SIZES.map(size => {
                                            const selected = sizes.find(s => s.size === size && s.color_name === managingSizesFor);
                                            return (
                                                <div key={size} className={`admin-size-item ${selected ? "active" : ""}`}>
                                                    <label className="admin-checkbox-label">
                                                        <input type="checkbox" checked={!!selected} onChange={() => toggleSize(size, managingSizesFor)} />
                                                        {size}
                                                    </label>
                                                    {selected && (
                                                        <input type="number" value={selected.stock} onChange={e => updateSizeStock(size, managingSizesFor, e.target.value)} placeholder="Stock" min="0" />
                                                    )}
                                                </div>
                                            );
                                        })}
                                    </div>
                                )}
                            </>
                        )}
                        <button className="admin-btn-sm" style={{marginTop:"1rem"}} onClick={handleSaveSizes}>Save Sizes</button>
                    </div>

                    <div className="admin-section">
                        <h3>Colors</h3>
                        <div className="admin-colors-list">
                            {colors.map((c, i) => (
                                <div key={i} className="admin-color-item">
                                    {c.color_hex && <span className="admin-color-swatch" style={{ background: c.color_hex }} />}
                                    <span>{c.color_name}</span>
                                    <button className="admin-btn-sm admin-btn-danger" onClick={() => setColors(colors.filter((_, j) => j !== i))}>Remove</button>
                                </div>
                            ))}
                        </div>
                        <div className="admin-preset-colors">
                            {PRESET_COLORS.map(pc => {
                                const already = colors.find(c => c.color_name === pc.color_name);
                                return (
                                    <button
                                        key={pc.color_name}
                                        className={`admin-preset-color-btn ${already ? "selected" : ""}`}
                                        title={pc.color_name}
                                        onClick={() => {
                                            if (already) {
                                                setColors(colors.filter(c => c.color_name !== pc.color_name));
                                            } else {
                                                setColors([...colors, pc]);
                                            }
                                        }}
                                    >
                                        <span className="admin-color-swatch" style={{ background: pc.color_hex }} />
                                        <span>{pc.color_name}</span>
                                        {already && <span style={{fontSize:"0.7rem"}}>✓</span>}
                                    </button>
                                );
                            })}
                        </div>
                        <button className="admin-btn-sm" onClick={handleSaveColors}>Save Colors</button>
                    </div>
                </div>
            )}
        </div>
    );
}
