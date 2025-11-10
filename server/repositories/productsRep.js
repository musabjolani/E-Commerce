const product = require("../models/product");

const getAllProducts = async () => {
  return await product.find().populate("category").populate("users");
};
const getProductById = async (id) => {
  return await product.findById(id).populate("category").populate("users");
};
const addProduct = async (productData) => {
  const newProduct = new product(productData);
  return await newProduct.save();
};
const updateProduct = async (productId, productData) => {
  const updated = await product.findByIdAndUpdate(productId, productData, {
    new: true,
  });
  return updated;
};
const deleteProduct = async (productId) => {
  const deleted = await product.findByIdAndDelete(productId);
  return deleted;
};

module.exports = {
  getAllProducts,
  getProductById,
  addProduct,
  updateProduct,
  deleteProduct,
};
