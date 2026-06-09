const mongoose = require("mongoose");

const logoutschema = new mongoose.Schema(
  {
    token: {
      type: String,
      required: [true, "token is required"],
    },
  },
  {
    timestamps: true,
  }
);

const logoutmodel = mongoose.model("tokenblacklist", logoutschema);

module.exports = logoutmodel;