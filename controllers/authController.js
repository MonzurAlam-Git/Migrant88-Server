const jwt = require("jsonwebtoken");
const { logLogin } = require("../services/auditService");

async function login(req, res) {
  const user = req.user;
  const ip = req.ip;
  const ua = req.headers["user-agent"];

  if (!user.isActive) {
    await logLogin({
      firebaseUID: user.firebaseUID,
      email: user.email,
      role: user.role,
      provider: user.provider,
      ipAddress: ip,
      userAgent: ua,
      success: false,
      failureReason: "User inactive",
    });
    return res.status(403).json({ message: "User inactive" });
  }

  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  await logLogin({
    userId: user._id,
    firebaseUID: user.firebaseUID,
    email: user.email,
    role: user.role,
    provider: user.provider,
    ipAddress: ip,
    userAgent: ua,
    success: true,
  });

  res.json({ token });
}

function me(req, res) {
  res.json({
    id: req.user._id,
    email: req.user.email,
    role: req.user.role,
  });
}

module.exports = { login, me };
