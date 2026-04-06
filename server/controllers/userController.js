const getProfile = async (req, res, next) => {
  try {
    return res.json({
      user: {
        id: req.user._id,
        name: req.user.name,
        aadhaarNumber: req.user.aadhaarNumber,
        institutionName: req.user.institutionName,
        dateOfBirth: req.user.dateOfBirth,
        location: req.user.location,
        email: req.user.email,
        mobileNumber: req.user.mobileNumber,
      },
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getProfile,
};
