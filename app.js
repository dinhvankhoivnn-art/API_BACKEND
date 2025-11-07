const express = require("express");
const morgan = require("morgan");
const { notFound } = require("./middlewares/notFound");
const { errorHandler } = require("./middlewares/errorHandler");
const bootcamp = require("./routes/bootcamp");

const app = express();
require("dotenv").config({ path: ".env" });
const port = process.env.PORT || 5000;
require("express-async-errors");
// ! middleware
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
app.use(notFound);
app.use(errorHandler);
app.listen(port, () =>
  console.log(
    `Server đang chạy trên cổng ${port} , ở môi trường ${process.env.NODE_ENV}`
  )
);
