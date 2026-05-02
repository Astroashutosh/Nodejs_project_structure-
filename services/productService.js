const Product = require("../models/Product");

exports.createProduct = async (data, userId) => {
  return await Product.create({ ...data, user: userId });
};

exports.getAllProducts = async () => {
  return await Product.find().populate("user", "email");
};

exports.updateProduct = async (id, data, userId) => {
  const product = await Product.findById(id);

  if (!product) throw new Error("Product not found");

  if (product.user.toString() !== userId) {
    throw new Error("Unauthorized");
  }

  return await Product.findByIdAndUpdate(id, data, { new: true });
};

exports.deleteProduct = async (id, userId) => {
  const product = await Product.findById(id);

  if (!product) throw new Error("Product not found");

  if (product.user.toString() !== userId) {
    throw new Error("Unauthorized");
  }

  await product.deleteOne();
};