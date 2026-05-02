// const express = require("express");
// const mongoose = require("mongoose");

// const app = express();
// app.use(express.json());

// // DB connect
// // mongoose.connect("mongodb://127.0.0.1:27017/myapp")
// // mongoose.connect("mongodb+srv://dsv:latest123@cluster0.imgocgo.mongodb.net/?appName=Cluster0")
// mongoose.connect(process.env.MONGO_URI)
//   .then(() => console.log("DB Connected"))
//   .catch(err => console.log(err));

// // routes
// const authRoutes = require("./routes/authRoutes");
// app.use("/api/auth", authRoutes);


// app.listen(3000, () => {
//   console.log("Server running on 3000");
// });



const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();
app.use(express.json()); 

// routes
const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);
const userRoutes= require("./routes/userRoutes");
app.use("/user",userRoutes);

app.use(require("./middleware/errorMiddleware"));

// DB connect
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("DB Connected ✅"))
  .catch(err => console.log(err));

const productRoutes = require("./routes/productRoutes");
app.use("/api/products", productRoutes);


app.listen(3000, () => {
  console.log("Server running on 3000 🚀");
});