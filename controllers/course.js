/**
 * @route GET /api/v1/bootcamps/::bootcampID/courses
 * @access Public
 * @description Get all courses
 */

const expressAsyncHandler = require("express-async-handler");
const Course = require("../models/Course");
const { StatusCodes } = require("http-status-codes");

const getAllCourses = expressAsyncHandler(async (req, res) => {
  let query;
  if (req.params.bootcampID) {
    // ! tìm kếm theo ID bootcamp
    query = Course.find({ bootcamp: req.params.bootcampID });
  } else {
    // ! trả về tất cả courses
    query = Course.find({}).populate({
      // ! lấy ra dữ liệu của bootcamp thông qua field bootcamp [Courses] lấy ra name và description
      path: "bootcamp",
      select: "name description",
    });
  }
  const courses = await query;
  res.status(StatusCodes.OK).json({
    success: true,
    count: courses.length,
    data: courses,
  });
});
module.exports = { getAllCourses };
