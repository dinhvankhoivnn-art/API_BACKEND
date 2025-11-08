const {
  getAllBootcamps,
  createNewBootcamp,
  getBootcampById,
  updateBootcampById,
  deleteBootcampById,
  getBootcampsInRadius,
  filterBootcampQuery,
} = require("../controllers/bootcamp");

const router = require("express").Router();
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
