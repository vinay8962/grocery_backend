const authRoutes = require("./auth");
const { orderRoutes } = require("./order");
const { categoryRoutes, productRoutes } = require("./products");
const prefix = "/api";

const registerRoutes = async (fastify, opts) => {
  fastify.register(authRoutes, { prefix: prefix });
  fastify.register(productRoutes, { prefix: prefix });
  fastify.register(categoryRoutes, { prefix: prefix });
  fastify.register(orderRoutes, { prefix: prefix });
};

module.exports = {
  registerRoutes,
};
