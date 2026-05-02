// const express = require("express");
// const router = express.Router();

// const productController = require("../controllers/productController");
// const authMiddleware = require("../middleware/authMiddleware");

// router.post("/", productController.create);
// router.get("/", productController.getAll);
// router.put("/:id", authMiddleware, productController.update);
// router.delete("/:id", authMiddleware, productController.remove);

// module.exports = router;



const express = require("express");
const router = express.Router();

const productController = require("../controllers/productController");
const authMiddleware = require("../middleware/authMiddleware");
const validate = require("../middleware/validate");

const {
  createProductSchema,
  updateProductSchema
} = require("../validations/productValidation");

// CREATE
router.post(
  "/",
  authMiddleware,
  validate(createProductSchema),
  productController.create
);

// UPDATE
router.put(
  "/:id",
  authMiddleware,
  validate(updateProductSchema),
  productController.update
);

module.exports = router;