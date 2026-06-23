const app = require("../src/app");
const connectDB = require("../src/db/db");

module.exports = async (req, res) => {
  try {
    await connectDB();
    return app(req, res);
  } catch (error) {
    console.error("API startup error:", error.message);
    return res.status(500).json({
      message: "Backend failed to start",
    });
  }
};
