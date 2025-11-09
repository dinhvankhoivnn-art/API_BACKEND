const mongoose = require("mongoose");
const colors = require("colors");
const dotenv = require("dotenv");
const fs = require("fs");

const Bootcamp = require("./models/Bootcamp");
const { connectDB } = require("./db/connectDB");
const createHttpError = require("http-errors");
const Course = require("./models/Course");
dotenv.config({ path: ".env" });
// ! kết nối db
connectDB();
// ! giải mã đọc file
const bootcamps = JSON.parse(
  fs.readFileSync(`${__dirname}/_data/bootcamps.json`, "utf-8"),
);
const course = JSON.parse(
  fs.readFileSync(`${__dirname}/_data/courses.json`, "utf-8"),
);

// ! importData

const importData = async () => {
  try {
    await Bootcamp.create(bootcamps);
    await Course.create(course);
    console.log("Dữ liệu đã được import thành công".green.inverse);
  } catch (error) {
    throw createHttpError.BadRequest(
      `Lỗi khi import dữ liệu : ${error.message}`,
    );
  }
};
// ! deleteData
const deleteData = async () => {
  try {
    if (process.env.NODE_ENV !== "development") {
      throw createHttpError.BadRequest(
        "Chỉ được chạy ở môi trường development",
      );
    }
    await Bootcamp.deleteMany();
    await Course.deleteMany();
    console.log("Dữ liệu đã được xóa thành công".red.inverse);
  } catch (error) {
    throw createHttpError.BadRequest(`Lỗi khi xoa dữ liệu : ${error.message}`);
  }
};
// ! cấu hình tập tin

const configProcessHandler = () => {
  if (process.argv[2] === "-i") {
    importData();
  } else if (process.argv[2] === "-d") {
    deleteData();
  }
};

configProcessHandler();
