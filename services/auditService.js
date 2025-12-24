const LoginAudit = require("../models/LoginAudit");

async function logLogin({
  userId,
  firebaseUID,
  email,
  role,
  provider,
  ipAddress,
  userAgent,
  success,
  failureReason,
}) {
  await LoginAudit.create({
    userId: userId || null,
    firebaseUID,
    email,
    role,
    provider,
    ipAddress,
    userAgent,
    success,
    failureReason,
  });
}

module.exports = { logLogin };
