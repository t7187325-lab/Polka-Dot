const adminService = require("../services/adminService");

const getAllProducts = async (req, res, next) => {
  try {
    const products = await adminService.getAllProducts();
    res.json(products);
  } catch (err) {
    next(err);
  }
};

const createProduct = async (req, res, next) => {
  try {
    const { title, description, price, discount_percent, categories = [] } = req.body;
    const newProductId = await adminService.createProduct(title, description, price, discount_percent, categories);
    res.status(201).json({ id: newProductId });
  }
  catch (err) {
    next(err);
  }
};

const updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, description, price, discount_percent, categories = [] } = req.body;
    const affectedRows = await adminService.updateProduct(id, title, description, price, discount_percent, categories);
    res.json({ affectedRows });
  }
  catch (err) {
    next(err);
  }
}

const deleteProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const affectedRows = await adminService.deleteProduct(id);
    res.json({ affectedRows });
  }
  catch (err) {
    next(err);
  }
}

const getAllOrders = async (req, res, next) => {
  try {
    const orders = await adminService.getAllOrders();
    res.json(orders);
  }
  catch (err) {
    next(err);
  }
}

const updateOrderStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const affectedRows = await adminService.updateOrderStatus(id, status);
    res.json({ affectedRows });
  }
  catch (err) {
    next(err);
  }
}

const getAllUsers = async (req, res, next) => {
  try {
    const users = await adminService.getAllUsers();
    res.json(users);
  }
  catch (err) {
    next(err);
  }
}

const deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const affectedRows = await adminService.deleteUser(id);
    res.json({ affectedRows });
  }
  catch (err) {
    next(err);
  }
}

module.exports = {
  getAllProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  getAllOrders,
  updateOrderStatus,
  getAllUsers,
  deleteUser
};
