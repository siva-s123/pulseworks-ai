import jwt from "jsonwebtoken";
const requireAuth = (req, res, next) => {
  const header = req.headers.authorization; // "Bearer <token>"
  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Login required" });
  }
  try {
    const token = header.split(" ")[1];
    req.user = jwt.verify(token, 'some-random-long-string'); // { userId, role, iat, exp }
    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid or expired token" });
  }
};
export default requireAuth;