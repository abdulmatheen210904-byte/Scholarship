const bcrypt = require("bcrypt");
const User = require("../models/User");

const seedAdmin = async () => {
  const adminEmail = (process.env.ADMIN_EMAIL || "admin@example.com").toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || "Admin@123";
  const dateSuffix = `${Date.now()}`.slice(-6);

  const existingUser = await User.findOne({ email: adminEmail });
  if (existingUser) {
    if (existingUser.role !== "admin") {
      existingUser.role = "admin";
      await existingUser.save();
      console.log(`Updated ${adminEmail} to admin role.`);
    }
    return;
  }

  const hashedPassword = await bcrypt.hash(adminPassword, 10);

  await User.create({
    name: "System Admin",
    aadhaarNumber: `999999${dateSuffix}`,
    institutionName: "Admin Office",
    dateOfBirth: new Date("1990-01-01"),
    location: "HQ",
    email: adminEmail,
    mobileNumber: `9000${dateSuffix}`,
    password: hashedPassword,
    role: "admin",
  });

  console.log(`Default admin created: ${adminEmail}`);
};

module.exports = seedAdmin;
