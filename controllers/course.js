const expressAsyncHandler = require("express-async-handler");
const Course = require("../models/Course");
const { StatusCodes } = require("http-status-codes");
const createHttpError = require("http-errors");
const Bootcamp = require("../models/Bootcamp");

/**
 * @route GET /api/v1/bootcamps/::bootcampID/courses
 * @access Public
 * @description Get all courses
 */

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
/**
 * @route GET /api/v1/courses/:id
 * @access Public
 * @description Get course by id
 */
const getCourseById = expressAsyncHandler(async (req, res) => {
  const { id } = req.params;
  try {
    const data = await Course.findById(id);
    if (!data) {
      throw createHttpError.NotFound(
        `Không tìm thấy dữ liệu Course theo ID [${id}]`
      );
    } else {
      res.status(StatusCodes.OK).json({
        success: true,
        data: data,
      });
    }
  } catch (error) {
    throw createHttpError.BadRequest(
      `Lỗi lấy dữ liệu Course theo ID [${id}] : ${error.message}`
    );
  }
});
/**
 * @route POST /api/v1/bootcamps/:bootcampID/courses
 * @access Public
 * @description Create new course
 */
const createNewCourse = expressAsyncHandler(async (req, res) => {
  try {
    const { bootcampID } = req.params;
    // ! check bootcampID
    const bootcamp = await Bootcamp.findById(bootcampID);
    if (!bootcamp) {
      throw createHttpError.NotFound(
        `Không tìm thấy dữ liệu Bootcamp theo ID [${bootcampID}]`
      );
    } else {
      const data = await Course.create(req.body);
      res.status(StatusCodes.CREATED).json({
        success: true,
        message: `Tạo mới dữ liệu Course thành công !`,
        data: data,
      });
    }
  } catch (error) {
    throw createHttpError.BadRequest(`Lỗi tạo mới Course : ${error.message}`);
  }
});
/**
 * @route PUT /api/v1/courses/:id
 * @access Public
 * @description Update course by id
 */
const updateCourseById = expressAsyncHandler(async (req, res) => {
  try {
    const { id } = req.params;
    const data = await Course.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!data) {
      throw createHttpError.NotFound(
        `Không tìm thấy dữ liệu Course theo ID : [${id}]`
      );
    } else {
      res.status(StatusCodes.OK).json({
        success: true,
        message: `Cap nhat Course thanh cong !`,
        data: data,
      });
    }
  } catch (error) {
    throw createHttpError.BadRequest(
      `Lỗi cập nhật Coure theo ID : [${id}]` + error.message
    );
  }
});

/**
 * @route DELETE /api/v1/courses/:id
 * @access Public
 * @description Delete course by id
 */

const deleteCourseById = expressAsyncHandler(async (req, res) => {
  const { id } = req.params;
  const data = await Course.findByIdAndDelete(id);
  // ! kiểm tra điều kiện
  if (!data) {
    throw createHttpError.NotFound(
      `Không tìm thấy dữ liệu Course theo ID : [${id}]`
    );
  }
  res.status(StatusCodes.OK).json({
    success: true,
    message: `Xoa Course thanh cong !`,
  });
});
module.exports = {
  getAllCourses,
  getCourseById,
  createNewCourse,
  updateCourseById,
  deleteCourseById,
};
