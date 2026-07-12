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
    const { name, description, price, category, discount_percent } = req.body;
    const newProductId = await adminService.createProduct(name, description, price, category, discount_percent || 0);
    res.status(201).json({ id: newProductId });
  }
  catch (err) {
    next(err);
  }
};

const updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, description, price, category, discount_percent } = req.body;
    const affectedRows = await adminService.updateProduct(id, name, description, price, category, discount_percent || 0);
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

const addProductImage = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { image_url, is_main, color_name } = req.body;
    const imageId = await adminService.addProductImage(id, image_url, is_main, color_name);
    res.status(201).json({ id: imageId });
  } catch (err) { next(err); }
};

const deleteProductImage = async (req, res, next) => {
  try {
    const { imageId } = req.params;
    const affectedRows = await adminService.deleteProductImage(imageId);
    res.json({ affectedRows });
  } catch (err) { next(err); }
};

const setProductSizes = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { sizes } = req.body;
    await adminService.setProductSizes(id, sizes);
    res.json({ success: true });
  } catch (err) { next(err); }
};

const setProductColors = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { colors } = req.body;
    await adminService.setProductColors(id, colors);
    res.json({ success: true });
  } catch (err) { next(err); }
};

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
  addProductImage,
  deleteProductImage,
  setProductSizes,
  setProductColors,
  getAllOrders,
  updateOrderStatus,
  getAllUsers,
  deleteUser
};
