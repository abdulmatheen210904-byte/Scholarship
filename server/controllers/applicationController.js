const mongoose = require("mongoose");
const Application = require("../models/Application");
const Scholarship = require("../models/Scholarship");

const requiredDocumentFields = ["aadhaarCard", "studentIdCard", "marksheet", "passportPhoto"];

const getDocumentPath = (file) => `/uploads/${file.filename}`;

const submitApplication = async (req, res, next) => {
  try {
    const {
      scholarshipId,
      scholarshipName,
      studentName,
      aadhaarNumber,
      institutionName,
      courseDegree,
      yearOfStudy,
      annualFamilyIncome,
      category,
      bankAccountNumber,
      ifscCode,
    } = req.body;

    if (
      !studentName ||
      !aadhaarNumber ||
      !institutionName ||
      !courseDegree ||
      !yearOfStudy ||
      !annualFamilyIncome ||
      !scholarshipName ||
      !category ||
      !bankAccountNumber ||
      !ifscCode
    ) {
      return res.status(400).json({ message: "Please fill all fields." });
    }

    if (!/^\d{12}$/.test(aadhaarNumber)) {
      return res.status(400).json({ message: "Aadhaar number must be 12 digits." });
    }

    if (!["General", "OBC", "SC", "ST"].includes(category)) {
      return res.status(400).json({ message: "Invalid category selected." });
    }

    if (!/^\d{9,18}$/.test(bankAccountNumber)) {
      return res.status(400).json({ message: "Bank account number must be 9 to 18 digits." });
    }

    if (!/^[A-Za-z]{4}0[A-Za-z0-9]{6}$/.test(ifscCode)) {
      return res.status(400).json({ message: "Please enter a valid IFSC code." });
    }

    const numericIncome = Number(annualFamilyIncome);
    if (Number.isNaN(numericIncome) || numericIncome <= 0) {
      return res.status(400).json({ message: "Annual family income must be a valid number." });
    }

    const files = req.files || {};
    const missingDocument = requiredDocumentFields.find((field) => !files[field] || !files[field][0]);
    if (missingDocument) {
      return res.status(400).json({ message: "Please upload all required documents." });
    }

    let scholarshipObjectId = null;
    if (scholarshipId && mongoose.Types.ObjectId.isValid(scholarshipId)) {
      const scholarship = await Scholarship.findById(scholarshipId);
      if (scholarship) {
        scholarshipObjectId = scholarship._id;
      }
    }

    const application = await Application.create({
      userId: req.user._id,
      scholarshipId: scholarshipObjectId,
      scholarshipName,
      studentName,
      aadhaarNumber,
      institutionName,
      courseDegree,
      yearOfStudy,
      annualFamilyIncome: numericIncome,
      category,
      bankAccountNumber,
      ifscCode: ifscCode.toUpperCase(),
      documents: {
        aadhaarCard: getDocumentPath(files.aadhaarCard[0]),
        studentIdCard: getDocumentPath(files.studentIdCard[0]),
        marksheet: getDocumentPath(files.marksheet[0]),
        passportPhoto: getDocumentPath(files.passportPhoto[0]),
      },
    });

    return res.status(201).json({
      message: "Application submitted successfully.",
      application,
    });
  } catch (error) {
    return next(error);
  }
};

const getUserApplications = async (req, res, next) => {
  try {
    const applications = await Application.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .select("scholarshipName category annualFamilyIncome status createdAt documents");

    return res.json({ applications });
  } catch (error) {
    return next(error);
  }
};

const updateApplicationStatus = async (req, res, next) => {
  try {
    const adminEmail = process.env.ADMIN_EMAIL;
    if (!adminEmail || req.user.email !== adminEmail.toLowerCase()) {
      return res.status(403).json({ message: "Only admin can update application status." });
    }

    const { status } = req.body;
    if (!["Pending", "Approved", "Rejected", "Holding"].includes(status)) {
      return res.status(400).json({ message: "Invalid status value." });
    }

    const application = await Application.findById(req.params.id);
    if (!application) {
      return res.status(404).json({ message: "Application not found." });
    }

    application.status = status;
    await application.save();

    return res.json({ message: "Application status updated.", application });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  submitApplication,
  getUserApplications,
  updateApplicationStatus,
};
