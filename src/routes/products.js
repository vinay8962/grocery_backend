const { getAllCategories } = require("../controllers/product/category");
const { getProductsByCategoryId } = require("../controllers/product/product");

const categoryRoutes = async (fastify, opts) => {
  fastify.get("/categories", getAllCategories);
};
const productRoutes = async (fastify, opts) => {
  fastify.get("/products/:categoryId", getProductsByCategoryId);
};

module.exports = {
  categoryRoutes,
  productRoutes,
};
