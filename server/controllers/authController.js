const authService = require("../services/authService");
const jwt = require("jsonwebtoken");
const { validateUser } = require("../models/userValidation");

const generateToken = (user) => {
  return jwt.sign(
    { userId: user.id, email: user.email, role: user.role, full_name: user.full_name },
    process.env.JWT_SECRET,
    { expiresIn: "3d" }
  );
};


const register = async (req, res, next) => {
  try {
    const { full_name, email, password } = req.body;
    validateUser({ full_name, email, password });
    if (await authService.getUserByEmail(email)) {
      throw new Error("Email already exists");
    }
    const user = await authService.createUser({ full_name, email, password });
    const token = generateToken(user);
    res.status(201).json({ message: "User created successfully", token });

  } catch (error) {
    next(error);
  }
}

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await authService.getUserByEmail(email);
    if (!user) {
      throw new Error("Invalid email or password");
    }
    if (!await authService.verifyPassword(password, user.password)) {
      throw new Error("Invalid email or password");
    }
    const token = generateToken(user);
    res.json({ message: "Login successful", token });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  register,
  login
};