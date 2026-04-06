const express = require("express");
const {
	getScholarships,
	searchScholarships,
	getScholarshipById,
} = require("../controllers/scholarshipController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", protect, getScholarships);
router.get("/search", protect, searchScholarships);
router.get("/:id", protect, getScholarshipById);

module.exports = router;
