const expressAsyncHandler = require("express-async-handler");
const { StatusCodes } = require("http-status-codes");

/**
 * @desc Get All Bootcamps
 * @route GET /api/v1/bootcamps
 * @access Public
 */
const getAllBootcamps = expressAsyncHandler(async (req, res) => {
  res.status(StatusCodes.OK).json({
    success: true,
    message: `Get all bootcamps`,
  });
});

/**
 * @desc Get Bootcamp By Id
 * @route GET /api/v1/bootcamps/:id
 * @access Public
 */
const getBootcampById = expressAsyncHandler(async (req, res) => {
  res.status(StatusCodes.OK).json({
    success: true,
    message: `Get Bootcamp by id [${req.params.id}]`,
  });
});

/**
 * @desc Create New Bootcamp
 * @route POST /api/v1/bootcamps/
 * @access Private
 */
const createNewBootcamp = expressAsyncHandler(async (req, res) => {
  res.status(StatusCodes.CREATED).json({
    success: true,
    message: "Create new bootcamp",
  });
});
/**
 * @desc Update Bootcamp By Id
 * @route PUT /api/v1/bootcamps/:id
 * @access Private
 */
const updateBootcampById = expressAsyncHandler(async (req, res) => {
  res.status(StatusCodes.OK).json({
    success: true,
    message: `Update bootcamp with id [${req.params.id}]`,
  });
});

/**
 * @desc Delete Bootcamp By Id
 * @route DELETE /api/v1/bootcamps/:id
 * @access Private
 */
const deleteBootcampById = expressAsyncHandler(async (req, res) => {
  res.status(StatusCodes.OK).json({
    success: true,
    message: `Delete bootcamp with id [${req.params.id}]`,
  });
});
module.exports = {
  getAllBootcamps,
  getBootcampById,
  createNewBootcamp,
  updateBootcampById,
  deleteBootcampById,
};
