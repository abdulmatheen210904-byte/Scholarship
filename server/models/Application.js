const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    scholarshipId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Scholarship",
      default: null,
    },
    scholarshipName: {
      type: String,
      required: true,
      trim: true,
    },
    studentName: {
      type: String,
      required: true,
      trim: true,
    },
    aadhaarNumber: {
      type: String,
      required: true,
      minlength: 12,
      maxlength: 12,
    },
    institutionName: {
      type: String,
      required: true,
      trim: true,
    },
    courseDegree: {
      type: String,
      required: true,
      trim: true,
    },
    yearOfStudy: {
      type: String,
      required: true,
      trim: true,
    },
    annualFamilyIncome: {
      type: Number,
      required: true,
      min: 0,
    },
    category: {
      type: String,
      enum: ["General", "OBC", "SC", "ST"],
      required: true,
    },
    bankAccountNumber: {
      type: String,
      required: true,
      trim: true,
    },
    ifscCode: {
      type: String,
      required: true,
      uppercase: true,
      trim: true,
    },
    documents: {
      aadhaarCard: {
        type: String,
        required: true,
      },
      studentIdCard: {
        type: String,
        required: true,
      },
      marksheet: {
        type: String,
        required: true,
      },
      passportPhoto: {
        type: String,
        required: true,
      },
    },
    status: {
      type: String,
      enum: ["Pending", "Approved", "Rejected", "Holding"],
      default: "Pending",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Application", applicationSchema);
