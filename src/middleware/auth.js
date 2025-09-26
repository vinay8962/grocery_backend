const jwt = require("jsonwebtoken");
const verifyToken = async (req, reply) => {
  try {
    const authHeader = req.headers["authorization"];
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return reply
        .status(401)
        .json({ success: false, message: "No token provided" });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
    req.user = decoded;
    return true;
  } catch (err) {
    console.error(err);
    return res
      .status(500)
      .json({ success: false, message: "Invalid or Expired Token" });
  }
};

module.exports = {
  verifyToken,
};
