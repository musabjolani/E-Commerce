const productsRep = require("../repositories/productsRep");
const { createResponse } = require("../utils/createResponse");

const getAllProducts = async () => {
  try {
    const products = await productsRep.getAllProducts();
    return createResponse(true, products, "Products retrieved");
  } catch (error) {
    console.error("getAllProducts error:", error);
    return createResponse(
      false,
      null,
      `Failed to retrieve products: ${error.message}`
    );
  }
};

const getProductById = async (productId) => {
  try {
    if (!productId)
      return createResponse(false, null, "Product ID is required");
    const product = await productsRep.getProductById(productId);
    if (!product)
      return createResponse(
        false,
        null,
        `Product with ID ${productId} not found`
      );
    return createResponse(true, product, "Product retrieved");
  } catch (error) {
    console.error("getProductById error:", error);
    return createResponse(
      false,
      null,
      `Failed to retrieve product: ${error.message}`
    );
  }
};

const addProduct = async (productData) => {
  try {
    const newProduct = await productsRep.addProduct(productData);
    return createResponse(true, newProduct, "Product created successfully");
  } catch (error) {
    console.error("addProduct error:", error);
    return createResponse(
      false,
      null,
      `Failed to add product: ${error.message}`
    );
  }
};

const updateProduct = async (productId, productData) => {
  try {
    if (!productId)
      return createResponse(false, null, "Product ID is required");
    const updatedProduct = await productsRep.updateProduct(
      productId,
      productData
    );
    if (!updatedProduct)
      return createResponse(
        false,
        null,
        `Product with ID ${productId} not found`
      );
    return createResponse(true, updatedProduct, "Product updated successfully");
  } catch (error) {
    console.error("updateProduct error:", error);
    return createResponse(
      false,
      null,
      `Failed to update product: ${error.message}`
    );
  }
};

const deleteProduct = async (productId) => {
  try {
    if (!productId)
      return createResponse(false, null, "Product ID is required");
    const deletedProduct = await productsRep.deleteProduct(productId);
    if (!deletedProduct)
      return createResponse(
        false,
        null,
        `Product with ID ${productId} not found`
      );
    return createResponse(true, deletedProduct, "Product deleted successfully");
  } catch (error) {
    console.error("deleteProduct error:", error);
    return createResponse(
      false,
      null,
      `Failed to delete product: ${error.message}`
    );
  }
};
module.exports = {
  getAllProducts,
  getProductById,
  addProduct,
  updateProduct,
  deleteProduct,
};
