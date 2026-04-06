const express = require("express");
const {
  getAllApplications,
  updateApplicationStatusByAdmin,
} = require("../controllers/adminController");
const { protect, isAdmin } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/applications", protect, isAdmin, getAllApplications);
router.put("/application/:id", protect, isAdmin, updateApplicationStatusByAdmin);

module.exports = router;
