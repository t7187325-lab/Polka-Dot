const validateUser = ({ full_name, email, password }) => {
  if (!full_name || !email || !password) throw new Error("Missing required fields");
  if (password.length < 6) throw new Error("Password must be at least 6 characters long");
  if (!email.includes("@")) throw new Error("Email must contain @ symbol");
};

module.exports = { validateUser };
