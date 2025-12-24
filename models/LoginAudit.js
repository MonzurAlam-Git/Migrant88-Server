const mongoose = require("mongoose");

const loginAuditSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
  firebaseUID: String,
  email: String,
  role: String,
  provider: { type: String, enum: ["password", "google"] },
  ipAddress: String,
  userAgent: String,
  success: Boolean,
  failureReason: String,
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("LoginAudit", loginAuditSchema);
