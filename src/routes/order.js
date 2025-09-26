const {
  confirmOrder,
  createOrder,
  getOrderById,
  getOrders,
  updateOrderStatus,
} = require("../controllers/order/order");
const { verifyToken } = require("../middleware/auth");

const orderRoutes = async (fastify, opts) => {
  fastify.addHook("preHandler", async (req, res) => {
    const isAuthenticated = await verifyToken(req, res);
    if (!isAuthenticated) {
      return res.code(401).send({ success: false, message: "Unauthorized" });
    }
  });
  fastify.post("/order", createOrder);
  fastify.get("/order", getOrders);
  fastify.patch("/order/:orderId/status", updateOrderStatus);
  fastify.post("/order/:orderId/confirm", confirmOrder);
  fastify.get("/order/:orderId", getOrderById);
};

module.exports = {
  orderRoutes,
};
