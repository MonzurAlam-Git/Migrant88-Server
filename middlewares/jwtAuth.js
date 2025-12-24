const jwt = require("jsonwebtoken");

function jwtAuth(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "No JWT provided" });

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.jwtUser = payload;
    next();
  } catch {
    return res.status(401).json({ message: "Invalid JWT" });
  }
}

module.exports = jwtAuth;
