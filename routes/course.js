const { getAllCourses } = require("../controllers/course");

const router = require("express").Router();

router.route("/").get(getAllCourses);
module.exports = router;
