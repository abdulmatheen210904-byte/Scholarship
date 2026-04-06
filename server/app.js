const path = require("path");
const fs = require("fs");
const express = require("express");
const session = require("express-session");
const dotenv = require("dotenv");

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const scholarshipRoutes = require("./routes/scholarshipRoutes");
const applicationRoutes = require("./routes/applicationRoutes");
const adminRoutes = require("./routes/adminRoutes");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");
const seedScholarships = require("./utils/seedScholarships");
const seedAdmin = require("./utils/seedAdmin");

dotenv.config({ path: path.join(__dirname, ".env") });

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  session({
    secret: process.env.SESSION_SECRET || "fallback_secret_key",
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 24 * 60 * 60 * 1000,
      httpOnly: true,
    },
  })
);

app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/scholarships", scholarshipRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/admin", adminRoutes);
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

const rootClientPath = path.join(__dirname, "..", "client");
const serverClientPath = path.join(__dirname, "client");
const clientPath = fs.existsSync(rootClientPath)
  ? rootClientPath
  : serverClientPath;
app.use(express.static(clientPath));

app.get("*", (req, res, next) => {
  if (req.path.startsWith("/api")) {
    return next();
  }
  return res.sendFile(path.join(clientPath, "index.html"));
});

app.use(notFound);
app.use(errorHandler);

const startServer = async () => {
  await connectDB();
  await seedAdmin();
  await seedScholarships();

  const port = Number(process.env.PORT) || 5000;

  return new Promise((resolve, reject) => {
    const server = app.listen(port, () => {
      console.log(`Server running on http://localhost:${port}`);
      resolve(server);
    });

    server.on("error", (error) => {
      if (error.code === "EADDRINUSE") {
        console.log(`Server is already running on http://localhost:${port}`);
        process.exit(0);
      }
      reject(error);
    });
  });
};

if (require.main === module) {
  startServer().catch((error) => {
    console.error(error.message || error);
    process.exit(1);
  });
}

module.exports = { app, startServer };
