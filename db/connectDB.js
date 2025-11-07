const createHttpError = require("http-errors");
const mongoose = require("mongoose");
const colors = require("colors");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB connected: ${conn.connection.host.cyan.bgGreen}`);
  } catch (error) {
    throw createHttpError.BadRequest(
      `Lỗi kết nối đến MongoDB: ${error.message.red.underline.bold}`
    );
  }
};
module.exports = {
  connectDB,
};
