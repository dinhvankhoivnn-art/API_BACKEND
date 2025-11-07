const {
  getAllBootcamps,
  createNewBootcamp,
  getBootcampById,
  updateBootcampById,
  deleteBootcampById,
} = require("../controllers/bootcamp");

const router = require("express").Router();

// ! router tĩnh
router.route("/").get(getAllBootcamps).post(createNewBootcamp);
// ! router động
router
  .route("/:id")
  .get(getBootcampById)
  .put(updateBootcampById)
  .delete(deleteBootcampById);
module.exports = router;
