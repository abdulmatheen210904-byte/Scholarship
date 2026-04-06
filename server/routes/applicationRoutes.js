const express = require("express");
const multer = require("multer");
const {
  submitApplication,
  getUserApplications,
  updateApplicationStatus,
} = require("../controllers/applicationController");
const { protect } = require("../middleware/authMiddleware");
const { uploadApplicationDocuments } = require("../middleware/uploadMiddleware");

const router = express.Router();

const handleApplicationUpload = (req, res, next) => {
  uploadApplicationDocuments(req, res, (err) => {
    if (!err) {
      return next();
    }

    if (err instanceof multer.MulterError && err.code === "LIMIT_FILE_SIZE") {
      return res.status(400).json({ message: "Each file must be 2MB or smaller." });
    }

    return res.status(400).json({ message: err.message || "File upload failed." });
  });
};

router.post("/", protect, handleApplicationUpload, submitApplication);
router.get("/user", protect, getUserApplications);
router.patch("/:id/status", protect, updateApplicationStatus);

module.exports = router;
