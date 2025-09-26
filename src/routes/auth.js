const {
  fetchUser,
  loginCustomer,
  loginDeliveryPartner,
  refreshToken,
} = require("../controllers/auth/auth");
const { updateUser } = require("../controllers/tracking/user");
const { verifyToken } = require("../middleware/auth");

const authRoutes = async (fastify, opts) => {
  fastify.post("/customer/login", loginCustomer);
  fastify.post("/delivery/login", loginDeliveryPartner);
  fastify.post("/rfresh-token", refreshToken);
  fastify.get("/user", { preHandler: [verifyToken] }, fetchUser);
  fastify.patch("/user", { preHandler: [verifyToken] }, updateUser);
};

module.exports = authRoutes;
