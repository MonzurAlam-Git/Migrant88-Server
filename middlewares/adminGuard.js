const allowedDomains = process.env.ADMIN_DOMAINS.split(",");

function adminGuard(req, res, next) {
  if (!req.user) return res.status(401).json({ message: "User not found" });
  if (req.user.role !== "admin")
    return res.status(403).json({ message: "Admin role required" });

  const domain = req.user.email.split("@")[1];
  if (!allowedDomains.includes("@" + domain)) {
    return res
      .status(403)
      .json({ message: "Email domain not allowed for admin" });
  }

  next();
}

module.exports = adminGuard;
