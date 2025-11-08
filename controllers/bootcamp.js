const expressAsyncHandler = require("express-async-handler");

const Bootcamp = require("../models/Bootcamp");
const createHttpError = require("http-errors");
const { StatusCodes } = require("http-status-codes");
const { geoOpenCage } = require("../utils/geoOpenCage");

/**
 * @route GET /api/v1/bootcamps
 * @access Public
 * @description Get all bootcamps
 */
const getAllBootcamps = expressAsyncHandler(async (req, res) => {
  const data = await Bootcamp.find().sort(process.env.MONGO_SORT);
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
  const data = await Bootcamp.findByIdAndDelete(id);
  // ! kiểm tra điều kiện
  if (!data) {
    throw createHttpError.NotFound(`Không tìm thấy dữ liệu với id là ${id}`);
  }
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

const getAllBootcampsForSelects = expressAsyncHandler(async (req, res) => {
  /**
   *   "location": {
            "type": "Point",
            "coordinates": [
                103.0231695,
                21.386596
            ],
            "formattedAddress": "Trường Tiểu học Hà Nội - Điện Biên Phủ, Sùng Phái Sinh, Tân Thanh, Điện Biên Phủ, Tỉnh Điện Biên, Việt Nam",
            "street": "Điện Biên Phủ",
            "city": "Điện Biên Phủ",
            "state": "Việt Nam",
            "zipcode": "vn",
            "country": "Việt Nam"
        },
        "_id": "5d725a037b292f5f8ceff787",
        "name": "Codemasters",
        "description": "Is coding your passion? Codemasters will give you the skills and the tools to become the best developer possible. We specialize in full stack web development and data science",
        "website": "https://codemasters.com",
        "phone": "(333) 333-3333",
        "email": "enroll@codemasters.com",
        "address": "Điện Biên Phủ, Hà Nội",
        "careers": [
            "Web Development",
            "Data Science",
            "Business"
        ],
        "photo": "no-photo.jpg",
        "housing": false,
        "jobAssistance": false,
        "jobGuarantee": false,
        "acceptGi": false,
        "createdAt": "2025-11-08T04:48:29.989Z",
        "updatedAt": "2025-11-08T04:48:29.989Z",
        "slug": "codemasters",
        "__v": 0 => dissable loction
   */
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
module.exports = {
  getAllBootcamps,
  getBootcampById,
  createNewBootcamp,
  updateBootcampById,
  deleteBootcampById,
  getBootcampsInRadius,
  filterBootcampQuery,
  getAllBootcampsForSelects,
};
