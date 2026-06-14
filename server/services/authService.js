const db = require("../database/mysql");

const getUserByEmail = async (email) => {
  const [rows] = await db.query("SELECT * FROM users WHERE email = ?", [email]);
  return rows[0];
};

const getAllUsers = async () => {
  const [rows] = await db.query("SELECT * FROM users")
  return rows;
}

const createUser = async (full_name, email, password) => {
  const [result] = await db.query(
    "INSERT INTO users (full_name, email, password) VALUES (?, ?, ?)",
    [full_name, email, password]
  );
  return result.insertId;
};

module.exports = { getUserByEmail, getAllUsers, createUser };