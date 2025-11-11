const expressAsyncHandler = require("express-async-handler");

const Bootcamp = require("../models/Bootcamp");
const createHttpError = require("http-errors");
const { StatusCodes } = require("http-status-codes");
const { geoOpenCage } = require("../utils/geoOpenCage");
const Course = require("../models/Course");

/**
 * @route GET /api/v1/bootcamps
 * @access Public
 * @description Get all bootcamps
 */
const getAllBootcamps = expressAsyncHandler(async (req, res) => {
  const data = await Bootcamp.find()
    .sort(process.env.MONGO_SORT)
    .populate({
      path: "courses",
      select: "title description weeks tuition",
    })
    .select();
  // ! kiểm tra điều kiện
  if (data.length === 0) {
    throw createHttpError.BadRequest(`Không có dữ liệu Bootcamps nào`);
  }
  res.status(StatusCodes.OK).json({
    success: true,
    message: `Lấy toàn bộ dữ liệu thành công !`,
    count: data.length,
    data,
  });
});

/**
 * @route GET /api/v1/bootcamps/:id
 * @access Public
 * @description Get bootcamp by id
 */
const getBootcampById = expressAsyncHandler(async (req, res) => {
  const { id } = req.params;
  const data = await Bootcamp.findById(id);
  // ! kiểm tra điều kiện
  if (!data) {
    throw createHttpError.NotFound(`Không tìm thấy dữ liệu với id là ${id}`);
  }
  res.status(StatusCodes.OK).json({
    success: true,
    message: `Lấy dữ liệu thành công theo ID : [${id}] !`,
    data,
  });
});

/**
 * @route POST /api/v1/bootcamps
 * @access Public
 * @description Create new bootcamp
 */
const createNewBootcamp = expressAsyncHandler(async (req, res) => {
  const data = await Bootcamp.create(req.body);
  // ! kiểm tra điều kiện
  if (!data) {
    throw createHttpError.BadRequest(`Tạo dữ liệu thất bại !`);
  }
  res.status(StatusCodes.CREATED).json({
    success: true,
    message: `Tạo mới dữ liệu thành công !`,
    data,
  });
});

/**
 * @route PUT /api/v1/bootcamps/:id PUT /api/v1/bootcamps/:id
 * @access Public
 * @description Update bootcamp by id
 */
const updateBootcampById = expressAsyncHandler(async (req, res) => {
  const { id } = req.params;
  const data = await Bootcamp.findByIdAndUpdate(id, req.body, {
    new: true,
    runValidators: true,
  });
  // ! kiểm tra điều kiện
  if (!data) {
    throw createHttpError.NotFound(`Không tìm thấy dữ liệu với id là ${id}`);
  }
  res.status(StatusCodes.OK).json({
    success: true,
    message: `Cập nhật dữ liệu thành công theo ID : [${id}] !`,
    data,
  });
});

/**
 * @route DELETE /api/v1/bootcamps/:id
 * @access Public
 * @description Delete bootcamp by id
 */
const deleteBootcampById = expressAsyncHandler(async (req, res) => {
  const { id } = req.params;
  const data = await Bootcamp.findById(id);
  // ! kiểm tra điều kiện
  if (!data) {
    throw createHttpError.NotFound(`Không tìm thấy dữ liệu với id là ${id}`);
  }
  await Bootcamp.findByIdAndDelete(id);
  await Course.deleteMany({ bootcamp: id });
  res.status(StatusCodes.OK).json({
    success: true,
    message: `Xoa dữ liệu theo id : [${id}] !`,
  });
});

/**
 * @description Đo khoảng cách
 * @route /api/v1/bootcamps/radius/:zipcode/:distance
 * @access Public
 */

const getBootcampsInRadius = expressAsyncHandler(async (req, res) => {
  const { zipcode, distance } = req.params;
  // lấy lat , lng theo zip code
  const loc = await geoOpenCage(zipcode);
  console.log(loc);
  const { lat, lng } = loc.geometry;
  // ! tính toán đo khoảng cách
  const radius = distance / 3963;
  const data = await Bootcamp.find({
    location: {
      $geoWithin: { $centerSphere: [[lng, lat], radius] },
    },
  });
  res.status(StatusCodes.OK).json({
    success: true,
    message: `Lấy dữ liệu thành công theo mã ZipCode !`,
    data,
    count: data.length,
  });
});
/**
 * @description Tìm kiếm dữ liệu
 * @route /api/v1/bootcamps/query
 * @access Public
 */
const filterBootcampQuery = expressAsyncHandler(async (req, res) => {
  const { q, address } = req.query;
  try {
    const data = await Bootcamp.find({
      $and: [
        { name: { $regex: q, $options: "i" } },
        { address: { $regex: address, $options: "i" } },
      ],
    });
    if (data.length === 0) {
      throw createHttpError.BadRequest(
        `Không tìm thấy dữ liệu với name : ${q}`
      );
    } else {
      res.status(StatusCodes.OK).json({
        success: true,
        message: `Lấy dữ liệu theo tìm kiếm thành công  !`,
        data,
      });
    }
  } catch (error) {
    throw createHttpError.BadRequest(
      `Lỗi khi tìm kiếm dữ liệu hoặc thiếu dữ liệu ở trường name  hoặc address` +
        error.message
    );
  }
});

/**
 * @description Tìm kiếm dữ liệu
 * @route /api/v1/bootcamps/full
 * @access Public
 */
const getAllBootcampsForSelects = expressAsyncHandler(async (req, res) => {
  try {
    const data = await Bootcamp.find()
      .limit(10)
      .sort(process.env.MONGO_SORT)
      .select({
        slug: 1,
        name: 1,
        _id: 1,
        description: 1,
        website: 1,
        phone: 1,
        email: 1,
        address: 1,
        careers: 1,
        housing: 1,
        jobAssistance: 1,
        jobGuarantee: 1,
        acceptGi: 1,
      })
      .exec();
    if (data.length === 0) {
      throw createHttpError.BadRequest(
        `Không tìm thấy dữ liệu` + error.message
      );
    } else {
      res.status(StatusCodes.OK).json({
        success: true,
        message: `Lấy dữ liệu theo tìm kiếm thành công  !`,
        data,
      });
    }
  } catch (error) {
    throw createHttpError.BadRequest(
      `Lỗi lấy toàn bộ dữ liệu !` + error.message
    );
  }
});
/**
 * @description Tìm kiếm dữ liệu
 * @route /api/v1/bootcamps/pagination
 * @access Public
 */
const getAllBootcampHasPagination = expressAsyncHandler(async (req, res) => {
  try {
    // ! pagination
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const countData = await Bootcamp.countDocuments();
    const totalPage = Math.ceil(countData / limit);
    const data = await Bootcamp.find().limit(limit).skip(skip);
    if (data.length === 0) {
      throw createHttpError.NotFound(
        `Không tìm thấy dữ liệu !` + error.message
      );
    } else {
      // ! pagination
      const pagination = {
        page,
        limit,
        totalPage,
        countData,
        hasPrev: page > 1,
        hasNext: page < totalPage,
      };
      // ! kiểm tra điều kiện
      if (page > 1) {
        pagination.prev = page - 1;
      } else if (page < totalPage) {
        pagination.next = page + 1;
      }
      res.status(StatusCodes.OK).json({
        success: true,
        message: `Lấy dữ liệu theo tìm kiếm thành công  !`,
        pagination,
        data,
      });
    }
  } catch (error) {
    throw createHttpError.BadRequest(
      `Lỗi lấy toàn bộ dữ liệu !` + error.message
    );
  }
});
module.exports = {
  getAllBootcamps,
  getBootcampById,
  createNewBootcamp,
  updateBootcampById,
  deleteBootcampById,
  getBootcampsInRadius,
  filterBootcampQuery,
  getAllBootcampsForSelects,
  getAllBootcampHasPagination,
};
