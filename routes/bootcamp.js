const {
  getAllBootcamps,
  createNewBootcamp,
  getBootcampById,
  updateBootcampById,
  deleteBootcampById,
  getBootcampsInRadius,
  filterBootcampQuery,
  getAllBootcampsForSelects,
  getAllBootcampHasPagination,
} = require("../controllers/bootcamp");

const router = require("express").Router();
// ! lấy ra courseRouter
const courseRouter = require("./course");
router.use("/:bootcampID/courses", courseRouter);
// !tìm kiếm và pagiantion
router.route("/pagination").get(getAllBootcampHasPagination);
// ! full
router.route("/full").get(getAllBootcampsForSelects);
// ! tìm kiếm
router.route("/search").get(filterBootcampQuery);
// ! radius
router.route("/radius/:zipcode/:distance").get(getBootcampsInRadius);
// ! router tĩnh
router.route("/").get(getAllBootcamps).post(createNewBootcamp);
// ! router động
router
  .route("/:id")
  .get(getBootcampById)
  .put(updateBootcampById)
  .delete(deleteBootcampById);
module.exports = router;
