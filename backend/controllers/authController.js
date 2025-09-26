import axios from 'axios';
import Admin from '../models/Admin.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'supersecret';
const RECAPTCHA_SECRET = process.env.RECAPTCHA_SECRET_KEY;

const login = async (req, res) => {
  const { email, password, recaptchaToken } = req.body;
  const ip = req.ip;
  try {

    // ✅ 1. Verify reCAPTCHA token with Google
    // const response = await axios.post(
    //   `https://www.google.com/recaptcha/api/siteverify`,
    //   null,
    //   {
    //     params: {
    //       secret: RECAPTCHA_SECRET,
    //       response: recaptchaToken,
    //       remoteip: ip,
    //     },
    //   }
    // );

    // console.log('reCAPTCHA verify response:', response.data);
    // if (!response.data.success) {
    //   return res.status(400).json({ message: 'Failed reCAPTCHA verification.' });
    // }

    // ✅ 2. Find Admin
    const admin = await Admin.findOne({ email })
      .populate('role')
      .populate('designation');

    if (!admin || admin.isDeleted || !admin.isActive) {
      return res.status(401).json({ message: 'Unauthorized access.' });
    }

    const isPasswordCorrect = await bcrypt.compare(password, admin.password);

    if (!isPasswordCorrect) {
      await Admin.findByIdAndUpdate(admin._id, {
        $inc: { wrongAttempts: 1 },
      });
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    // ✅ 3. Generate token
    const token = jwt.sign({ id: admin._id, role: admin.role.name }, JWT_SECRET, {
      expiresIn: '1d',
    });

    await Admin.findByIdAndUpdate(admin._id, {
      token,
      ipAddress: ip,
      lastLoginAt: new Date(),
      wrongAttempts: 0,
    });

    res.json({
      success: true,
      message: 'Login successful',
      token,
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
        designation: admin.designation,
      },
    });
  } catch (err) {
    console.error('Login Error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

export default {
  login,
};
