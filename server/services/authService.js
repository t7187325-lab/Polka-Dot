const db = require("../database/mysql");
const bcrypt = require("bcrypt");

const getUserByEmail = async (email) => {
  const [rows] = await db.query("SELECT * FROM users WHERE email = ?", [email]);
  return rows[0];
};

const getAllUsers = async () => {
  const [rows] = await db.query("SELECT * FROM users")
  return rows;
}

const createUser = async ({ full_name, email, password }) => {
  const hashedPassword = await bcrypt.hash(password, 10);
  const [result] = await db.query(
    "INSERT INTO users (full_name, email, password) VALUES (?, ?, ?)",
    [full_name, email, hashedPassword]
  );
  return { id: result.insertId, email, full_name, role: "customer" };
};

const verifyPassword = async (password, hashedPassword) => {
  return bcrypt.compare(password, hashedPassword);
};

module.exports = {
  getUserByEmail,
  getAllUsers,
  createUser,
  verifyPassword
};