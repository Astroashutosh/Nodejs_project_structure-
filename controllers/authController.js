
// const User = require("../models/User");
// const bcrypt = require("bcryptjs");
// const jwt = require("jsonwebtoken");

// exports.register = async (req, res) => {
//   try {
//     const { name, email, password } = req.body;

//     const hashed = await bcrypt.hash(password, 10);
//     const user = new User({ name, email, password: hashed });

//     await user.save();

//     res.json({ msg: "User Registered" });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

// exports.login = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const user = await User.findOne({ email });
//     if (!user) return res.status(400).json({ msg: "User not found" });

//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) return res.status(400).json({ msg: "Wrong password" });

//     const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

//     res.json({ token });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };




const authService = require("../services/authService");

exports.register = async (req, res) => {
  try {
    const data = await authService.registerUser(req.body);
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const data = await authService.loginUser(req.body);
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};