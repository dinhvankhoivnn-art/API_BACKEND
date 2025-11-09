require("dotenv").config({ path: ".env" });
const express = require("express");
const morgan = require("morgan");
const { notFound } = require("./middlewares/notFound");
const { errorHandler } = require("./middlewares/errorHandler");
const bootcamp = require("./routes/bootcamp");
const { connectDB } = require("./db/connectDB");

require("express-async-errors");
const course = require("./routes/course");

const app = express();
// todo: khởi động DB
connectDB();
const port = process.env.PORT || 5000;
// ! middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
} else {
  app.use(morgan("tiny"));
}
app.get("/", (req, res) => {
  res.send("hello from simple server :)");
});
// ! routers
app.use("/api/v1/bootcamps", bootcamp);
app.use("/api/v1/courses", course);
app.use(notFound);
app.use(errorHandler);
const server = app.listen(port, () =>
  console.log(
    `Server đang chạy trên cổng ${port} , ở môi trường ${process.env.NODE_ENV}`
  )
);
process.on("unhandledRejection", (err, promise) => {
  console.log(`Lỗi không được xử lý : ${err.message}`);
  server.close(() => process.exit(1));
});
