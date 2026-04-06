const fs = require("fs");
const path = require("path");
const multer = require("multer");

const uploadDir = path.join(__dirname, "..", "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const safeFieldName = file.fieldname.replace(/[^a-zA-Z0-9_-]/g, "");
    cb(null, `${safeFieldName}-${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`);
  },
});

const allowedMimeTypes = ["application/pdf", "image/jpeg", "image/png"];

const fileFilter = (req, file, cb) => {
  if (allowedMimeTypes.includes(file.mimetype)) {
    return cb(null, true);
  }
  return cb(new Error("Only PDF, JPG, and PNG files are allowed."));
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 2 * 1024 * 1024,
  },
});

const uploadApplicationDocuments = upload.fields([
  { name: "aadhaarCard", maxCount: 1 },
  { name: "studentIdCard", maxCount: 1 },
  { name: "marksheet", maxCount: 1 },
  { name: "passportPhoto", maxCount: 1 },
]);

module.exports = {
  uploadApplicationDocuments,
};
