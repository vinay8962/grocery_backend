const mongoose = require("mongoose");

const connectDb = async (uri) => {
  try {
    const conn = await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (err) {
    console.error("❌ Error connecting to MongoDB:", error.message);
    process.exit(1); // Exit process if DB fails
  }
};

module.exports = connectDb;
