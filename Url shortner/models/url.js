const mongoose = require("mongoose");

const urlSchema = new mongoose.Schema({
  shortId: {
    type: String,
    required: true,
    unique: true,
  },
  redirectURL: {
    type: String,
    required: true,
  },
  visitHistory: [
    {
      timestamp: {
        type: Number,
        required: true,
      },
    },
  ],

  // 👇 CHANGE HERE
  createdBy: {
    type: String,
    required: true,
  },

  creatorType: {
    type: String,
    enum: ["USER", "BOT"],
    required: true,
  },
});

const Url = mongoose.model("Url", urlSchema);
module.exports = Url;
