const expressAsyncHandler = require("express-async-handler");

const Bootcamp = require("../models/Bootcamp");
const createHttpError = require("http-errors");
const { StatusCodes } = require("http-status-codes");

const getAllBootcamps = expressAsyncHandler(async (req, res) => {
  const data = await Bootcamp.find();
  // ! kiểm tra điều kiện
  if (data.length === 0) {
    throw createHttpError.BadRequest(`Không có dữ liệu Bootcamps nào`);
  }
  res.status(StatusCodes.OK).json({
    success: true,
    message: `Lấy toàn bộ dữ liệu thành công !`,
    data,
  });
});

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
module.exports = {
  getAllBootcamps,
  getBootcampById,
  createNewBootcamp,
  updateBootcampById,
  deleteBootcampById,
};
