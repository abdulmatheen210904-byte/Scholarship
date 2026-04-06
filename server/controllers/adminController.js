const Application = require("../models/Application");

const getAllApplications = async (req, res, next) => {
  try {
    const { status } = req.query;
    const filter = {};

    if (status && ["Pending", "Approved", "Rejected", "Holding"].includes(status)) {
      filter.status = status;
    }

    const applications = await Application.find(filter)
      .populate("userId", "name email institutionName")
      .sort({ createdAt: -1 });

    return res.json({ applications });
  } catch (error) {
    return next(error);
  }
};

const updateApplicationStatusByAdmin = async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!["Approved", "Rejected", "Holding"].includes(status)) {
      return res.status(400).json({ message: "Status must be Approved, Rejected, or Holding." });
    }

    const application = await Application.findById(req.params.id);
    if (!application) {
      return res.status(404).json({ message: "Application not found." });
    }

    application.status = status;
    await application.save();
    await application.populate("userId", "name email institutionName");

    return res.json({ message: "Application status updated.", application });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getAllApplications,
  updateApplicationStatusByAdmin,
};
