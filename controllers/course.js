/**
 * @route GET /api/v1/bootcamps/::bootcampID/courses
 * @access Public
 * @description Get all bootcamps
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
    query = Course.find({});
  }
  const courses = await query;
  res.status(StatusCodes.OK).json({
    success: true,
    count: courses.length,
    data: courses,
  });
});
module.exports = { getAllCourses };
