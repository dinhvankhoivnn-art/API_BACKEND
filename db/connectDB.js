const createHttpError = require("http-errors");
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    throw createHttpError.BadRequest(
      `Lỗi kết nối đến MongoDB: ${error.message}`
    );
  }
};
module.exports = {
  connectDB,
};
