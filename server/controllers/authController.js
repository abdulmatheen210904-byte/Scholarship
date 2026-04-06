const bcrypt = require("bcrypt");
const User = require("../models/User");

const signup = async (req, res, next) => {
  try {
    const {
      name,
      aadhaarNumber,
      institutionName,
      dateOfBirth,
      location,
      email,
      mobileNumber,
      password,
    } = req.body;

    if (
      !name ||
      !aadhaarNumber ||
      !institutionName ||
      !dateOfBirth ||
      !location ||
      !email ||
      !mobileNumber ||
      !password
    ) {
      return res.status(400).json({ message: "Please provide all required fields." });
    }

    if (!/^\d{12}$/.test(aadhaarNumber)) {
      return res.status(400).json({ message: "Aadhaar number must be 12 digits." });
    }

    if (!/^\d{10}$/.test(mobileNumber)) {
      return res.status(400).json({ message: "Mobile number must be 10 digits." });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters." });
    }

    const existingUser = await User.findOne({
      $or: [{ email: email.toLowerCase() }, { aadhaarNumber }, { mobileNumber }],
    });

    if (existingUser) {
      return res.status(409).json({ message: "User already exists with provided details." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      aadhaarNumber,
      institutionName,
      dateOfBirth,
      location,
      email: email.toLowerCase(),
      mobileNumber,
      password: hashedPassword,
    });

    return res.status(201).json({
      message: "Signup successful. Please log in.",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    return next(error);
  }
};

const adminSignup = async (req, res, next) => {
  try {
    const {
      name,
      aadhaarNumber,
      institutionName,
      dateOfBirth,
      location,
      email,
      mobileNumber,
      password,
      adminAccessCode,
    } = req.body;

    if (
      !name ||
      !aadhaarNumber ||
      !institutionName ||
      !dateOfBirth ||
      !location ||
      !email ||
      !mobileNumber ||
      !password ||
      !adminAccessCode
    ) {
      return res.status(400).json({ message: "Please provide all required fields." });
    }

    const expectedAdminCode = process.env.ADMIN_SIGNUP_CODE || "ADMIN123";
    if (adminAccessCode !== expectedAdminCode) {
      return res.status(403).json({ message: "Invalid admin access code." });
    }

    if (!/^\d{12}$/.test(aadhaarNumber)) {
      return res.status(400).json({ message: "Aadhaar number must be 12 digits." });
    }

    if (!/^\d{10}$/.test(mobileNumber)) {
      return res.status(400).json({ message: "Mobile number must be 10 digits." });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters." });
    }

    const existingUser = await User.findOne({
      $or: [{ email: email.toLowerCase() }, { aadhaarNumber }, { mobileNumber }],
    });

    if (existingUser) {
      return res.status(409).json({ message: "User already exists with provided details." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      aadhaarNumber,
      institutionName,
      dateOfBirth,
      location,
      email: email.toLowerCase(),
      mobileNumber,
      password: hashedPassword,
      role: "admin",
    });

    return res.status(201).json({
      message: "Admin signup successful. Please log in.",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    return next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required." });
    }

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials." });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials." });
    }

    req.session.userId = user._id;

    return res.json({
      message: "Login successful.",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    return next(error);
  }
};

const logout = async (req, res, next) => {
  try {
    req.session.destroy((err) => {
      if (err) {
        return next(err);
      }
      return res.clearCookie("connect.sid").json({ message: "Logged out successfully." });
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  signup,
  adminSignup,
  login,
  logout,
};
