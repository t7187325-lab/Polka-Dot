const authService=require("../services/authService" );
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const generateToken = (user) => {
  return jwt.sign(
    { userId: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "3d" }
  );
};


const register = async (req, res, next) => {
  try {
    const { full_name, email, password } = req.body;
    if (await authService.getUserByEmail(email)) {
      throw new Error("Email already exists");
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await authService.createUser({
      full_name,
      email,
      password: hashedPassword,
    });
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
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new Error("Invalid email or password");
    }
    const token = generateToken(user);
    res.json({ message: "Login successful", token });
  } catch (error) {
    next(error);
  }
}

module.exports = { register, login };