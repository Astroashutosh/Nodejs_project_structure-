const productService = require("../services/productService");

exports.create = async (req, res) => {
  try {
    const product = await productService.createProduct(req.body, req.user.id);
    res.json(product);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};



exports.getAll = async (req, res) => {
  const products = await productService.getAllProducts();
  res.json(products);
};

exports.update = async (req, res) => {
  try {
    const product = await productService.updateProduct(
      req.params.id,
      req.body,
      req.user.id
    );
    res.json(product);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    await productService.deleteProduct(req.params.id, req.user.id);
    res.json({ msg: "Deleted" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};