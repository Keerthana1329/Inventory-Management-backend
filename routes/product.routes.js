const express = require("express");
const { allProducts, createProduct, updateProduct, deleteProduct } = require("../controllers/product.controller");
const router = express.Router();

router.get("/",allProducts);
router.post("/create-product",createProduct);
router.put("/:id",updateProduct);
router.delete("/:id",deleteProduct);

module.exports = router;