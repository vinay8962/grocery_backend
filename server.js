const dotenv = require("dotenv");
const connectDb = require("./src/config/connectDb");
const fastify = require("fastify");
const { PORT } = require("./src/config/config");

dotenv.config();

const dburi = process.env.MONGO_URI;

const start = async () => {
  try {
    await connectDb(dburi);

    const app = fastify();

    app.listen({ port: PORT, host: "0.0.0.0" }, (err, address) => {
      if (err) {
        console.error(err);
        process.exit(1);
      }
      console.log(`✅ Grocery app running on ${address}`);
    });
  } catch (err) {
    console.error("❌ Error starting app:", err);
    process.exit(1);
  }
};

start();
