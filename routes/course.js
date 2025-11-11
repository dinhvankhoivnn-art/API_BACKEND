const { getAllCourses, getCourseById } = require("../controllers/course");

const router = require("express").Router({ mergeParams: true });

router.route("/").get(getAllCourses);
router.route("/:id").get(getCourseById);
module.exports = router;
