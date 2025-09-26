import express from 'express';
import authController from '../controllers/authController.js';
// import authMiddleware from '../middleware/authMiddleware.js';
const router = express.Router();

// router.post('/login',authMiddleware, authController.login);
router.post('/login', authController.login);

// ✅ Export the router as default
export default router;

