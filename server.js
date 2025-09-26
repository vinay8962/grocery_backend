const dotenv = require("dotenv");
const connectDb = require("./src/config/connectDb");
const fastify = require("fastify");
const { PORT } = require("./src/config/config");
const fastifySocketIO = require("fastify-socket.io");
const { registerRoutes } = require("./src/routes");
dotenv.config();

const dburi = process.env.MONGO_URI;

const start = async () => {
  try {
    await connectDb(dburi);

    const app = fastify();
    app.register(fastifySocketIO, {
      cors: {
        origin: "*",
      },
      pingInterval: 10000,
      pingTimeout: 5000,
      transports: ["websocket"],
    });
    await registerRoutes(app);
    app.listen({ port: PORT, host: "0.0.0.0" }, (err, address) => {
      if (err) {
        console.error(err);
        process.exit(1);
      }
      console.log(`✅ Grocery app running on ${address}`);
    });
    app.ready().then(() => {
      app.io.on("connection", (socket) => {
        console.log("⚡️ New client connected");
        socket.on("joinRoom", (room) => {
          socket.join(room);
          console.log(`➡️ Client joined room: ${room}`);
        });
        socket.on("disconnect", () => {
          console.log(`Disconnect: Client disconnected`);
        });
      });
    });
  } catch (err) {
    console.error("❌ Error starting app:", err);
    process.exit(1);
  }
};

start();
