import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.js'; // ✅ Add `.js` if you're using ES modules

const authMiddleware = async (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  const JWT_SECRET = process.env.JWT_SECRET;

  if (!token) {
    return res.status(401).json({ message: 'Access denied. No token provided.' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;

    // Optional: load full admin details
    req.admin = await Admin.findById(decoded.id).populate('role');

    next();
  } catch (err) {
    return res.status(403).json({ message: 'Invalid or expired token.' });
  }
};

export default authMiddleware;
