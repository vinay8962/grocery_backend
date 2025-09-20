const dotenv = require("dotenv");
const connectDb = require("./src/config/connectDb");

dotenv.config();

const dburi = process.env.MONGO_URI;

connectDb(dburi);
