const admin = require("../config/firebase");
const User = require("../models/User");

async function firebaseAuth(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token)
    return res.status(401).json({ message: "No Firebase token provided" });

  try {
    const decoded = await admin.auth().verifyIdToken(token);
    req.firebaseUser = decoded;

    let user = await User.findOne({ firebaseUID: decoded.uid });
    if (!user) {
      user = await User.create({
        firebaseUID: decoded.uid,
        email: decoded.email,
        provider: decoded.firebase.sign_in_provider || "password",
      });
    }

    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid Firebase token" });
  }
}

module.exports = firebaseAuth;
