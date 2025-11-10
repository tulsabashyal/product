const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/user");  // Adjust if necessary for your project structure

// Signup Controller
const signup = async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;

    // Validate input
    if (!name || !email || !password || !phone) {
      return res.status(400).json({ message: "All fields are required." });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: "Email already in use." });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      phone,
    });

    return res.status(201).json({
      message: "User created successfully.",
      data: { user_id: newUser.user_id, name: newUser.name, email: newUser.email },
    });
  } catch (error) {
    console.error("Error in signup:", error);
    return res.status(500).json({ message: "Internal server error." });
  }
};

// Login Controller

const login = async (req, res) => {
    try {
      const { email, password } = req.body;
  
      // Validate input
      if (!email || !password) {
        return res.status(400).render('login', { message: "Email and password are required." });
      }
  
      // Find user by email
      const user = await User.findOne({ where: { email } });
      if (!user) {
        return res.status(400).render('login', { message: "Invalid email or password." });
      }
  
      // Compare passwords
      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        return res.status(400).render('login', { message: "Invalid email or password." });
      }
  
      // Generate JWT token (optional, if needed later)
      const token = jwt.sign(
        { user_id: user.user_id, email: user.email },
        process.env.JWT_SECRET || "secret",
        { expiresIn: "1h" }
      );
  
      // Redirect to the dashboard with user data
      res.render('dashboard', { 
        user: { user_id: user.user_id, name: user.name, email: user.email }
      });
    } catch (error) {
      console.error("Error in login:", error);
      return res.status(500).render('login', { message: "Internal server error." });
    }
  };
  
// const login = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     // Validate input
//     if (!email || !password) {
//       return res.status(400).json({ message: "Email and password are required." });
//     }

//     // Find user by email
//     const user = await User.findOne({ where: { email } });
//     if (!user) {
//       return res.status(400).json({ message: "Invalid email or password." });
//     }

//     // Compare passwords
//     const isPasswordValid = await bcrypt.compare(password, user.password);
//     if (!isPasswordValid) {
//       return res.status(400).json({ message: "Invalid email or password." });
//     }

//     // Generate JWT token
//     const token = jwt.sign(
//       { user_id: user.user_id, email: user.email },
//       process.env.JWT_SECRET || "secret",
//       { expiresIn: "1h" }
//     );

//     return res.status(200).json({
//       message: "Login successful.",
//       token,
//       user: { user_id: user.user_id, name: user.name, email: user.email },
//     });
//   } catch (error) {
//     console.error("Error in login:", error);
//     return res.status(500).json({ message: "Internal server error." });
//   }
// };

// Logout Controller
const logout = (req, res) => {
    try {
      // Clear the JWT token (if using cookies)
      res.clearCookie("token");  // Adjust the cookie name if necessary
  
      // Optionally, you can also send a response to the client to indicate successful logout
      res.redirect('/login');
    } catch (error) {
      console.error("Error in logout:", error);
      return res.status(500).json({ message: "Internal server error." });
    }
  };
  
  module.exports = { signup, login, logout };
  
