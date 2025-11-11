const {
  getAllCourses,
  getCourseById,
  createNewCourse,
} = require("../controllers/course");

const router = require("express").Router({ mergeParams: true });

router.route("/").get(getAllCourses).post(createNewCourse);
router.route("/:id").get(getCourseById);
module.exports = router;
