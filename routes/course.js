const {
  getAllCourses,
  getCourseById,
  createNewCourse,
  updateCourseById,
  deleteCourseById,
} = require("../controllers/course");

const router = require("express").Router({ mergeParams: true });

router.route("/").get(getAllCourses).post(createNewCourse);
router
  .route("/:id")
  .get(getCourseById)
  .put(updateCourseById)
  .delete(deleteCourseById);
module.exports = router;
