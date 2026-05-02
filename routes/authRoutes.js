
// const express = require("express");
// const router = express.Router();

// const User = require("../models/User");
// const bcrypt = require("bcryptjs");
// const jwt = require("jsonwebtoken");

// // yaha import karo middleware
// const authMiddleware = require("../middleware/authMiddleware");

// const SECRET = "mysecretkey";


// // REGISTER
// router.post("/register", async (req, res) => {
//   const { name, email, password } = req.body;

//   const hashed = await bcrypt.hash(password, 10);
//   const user = new User({ name, email, password: hashed });

//   await user.save();
//   res.json({ msg: "User Registered" });
// });


// // ✅ LOGIN
// router.post("/login", async (req, res) => {
//   const { email, password } = req.body;

//   const user = await User.findOne({ email });
//   if (!user) return res.status(400).json({ msg: "User not found" });

//   const isMatch = await bcrypt.compare(password, user.password);
//   if (!isMatch) return res.status(400).json({ msg: "Wrong password" });

//   const token = jwt.sign({ id: user._id }, SECRET);
//   res.json({ token });
// });

// router.get("/about",(req,res)=>{  res.send("All users");});


// // 🔒 PROTECTED ROUTE (👉 yaha add karo)
// router.get("/profile", authMiddleware, (req, res) => {
//   res.json({ msg: "Protected data", user: req.user });
// });

// module.exports = router;



const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/register", authController.register);
router.post("/login", authController.login);

router.get("/profile", authMiddleware, (req, res) => {
  res.json({ msg: "Protected", user: req.user });
});

module.exports = router;