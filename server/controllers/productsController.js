let productService = require("../services/productServ");
let express = require("express");
let router = express.Router();
const { createResponse } = require("../utils/createResponse");

// GET all products
router.get("/", async (req, res) => {
  try {
    const result = await productService.getAllProducts();
    const status = result.success ? 200 : 400;
    return res.status(status).json(result);
  } catch (error) {
    console.error("GET products error:", error);
    return res
      .status(500)
      .json(createResponse(false, null, "Internal server error"));
    //
  }
});

// GET product by ID
router.get("/:id", async (req, res) => {
  try {
    const result = await productService.getProductById(req.params.id);
    const status = result.success ? 200 : 400;
    return res.status(status).json(result);
  } catch (error) {
    console.error("GET product by ID error:", error);
    return res
      .status(500)
      .json(createResponse(false, null, "Internal server error"));
  }
});

// POST new product
router.post("/", async (req, res) => {
  try {
    const result = await productService.addProduct(req.body);
    const status = result.success ? 201 : 400;
    return res.status(status).json(result);
  } catch (error) {
    console.error("POST product error:", error);
    return res
      .status(500)
      .json(createResponse(false, null, "Internal server error"));
  }
});

// PUT update product
router.put("/:id", async (req, res) => {
  try {
    const result = await productService.updateProduct(req.params.id, req.body);

    const status = result.success
      ? 200
      : result.message.includes("not found")
      ? 404
      : 400;
    return res.status(status).json(result);
  } catch (error) {
    console.error("PUT product error:", error);
    return res
      .status(500)
      .json(createResponse(false, null, "Internal server error"));
  }
});

// DELETE product
router.delete("/:id", async (req, res) => {
  try {
    const result = await productService.deleteProduct(req.params.id);
    const status = result.success
      ? 200
      : result.message.includes("not found")
      ? 404
      : 400;
    return res.status(status).json(result);
  } catch (error) {
    console.error("DELETE product error:", error);
    return res
      .status(500)
      .json(createResponse(false, null, "Internal server error"));
  }
});

module.exports = router;
