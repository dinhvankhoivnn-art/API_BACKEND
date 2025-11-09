const { getAllCourses } = require("../controllers/course");

const router = require("express").Router({ mergeParams: true });

router.route("/").get(getAllCourses);
module.exports = router;
