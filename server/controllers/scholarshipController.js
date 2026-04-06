const Scholarship = require("../models/Scholarship");

const getScholarships = async (req, res, next) => {
  try {
    const { category } = req.query;
    const filter = {};

    if (category && category !== "All") {
      filter.category = category;
    }

    const scholarships = await Scholarship.find(filter).sort({ deadline: 1 });
    return res.json({ scholarships });
  } catch (error) {
    return next(error);
  }
};

const searchScholarships = async (req, res, next) => {
  try {
    const q = req.query.q || "";
    const scholarships = await Scholarship.find({
      title: { $regex: q, $options: "i" },
    }).sort({ deadline: 1 });

    return res.json({ scholarships });
  } catch (error) {
    return next(error);
  }
};

const getScholarshipById = async (req, res, next) => {
  try {
    const scholarship = await Scholarship.findById(req.params.id);
    if (!scholarship) {
      return res.status(404).json({ message: "Scholarship not found." });
    }

    return res.json({ scholarship });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getScholarships,
  searchScholarships,
  getScholarshipById,
};
