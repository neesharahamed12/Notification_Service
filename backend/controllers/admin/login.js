import Admin from '../../models/Admin';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || "yoursecretkey";

const RECAPTCHA_SECRET = process.env.RECAPTCHA_SECRET_KEY;

// 1. Verify reCAPTCHA token with Google
try {
  const response = await axios.post(
    `https://www.google.com/recaptcha/api/siteverify`,
    null,
    {
      params: {
        secret: RECAPTCHA_SECRET,
        response: recaptchaToken,
        remoteip: ip,
      },
    }
  );

  if (!response.data.success) {
    return res.status(400).json({ message: 'Failed reCAPTCHA verification.' });
  }
} catch (err) {
  return res.status(500).json({ message: 'Error verifying reCAPTCHA' });
}

// 2. Normal login logic

exports.login = async (req, res) => {
  const { email, password } = req.body;
  const ip = req.ip;

  try {
    const admin = await Admin.findOne({ email });

    if (!admin || admin.isDeleted || admin.status !== "Active") {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const isMatch = await bcrypt.compare(password, admin.password);

    if (!isMatch) {
      await Admin.findByIdAndUpdate(admin._id, { $inc: { wrong_attempts: 1 } });
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign({ id: admin._id, role: "admin" }, JWT_SECRET, {
      expiresIn: "1d",
    });

    await Admin.findByIdAndUpdate(admin._id, {
      token,
      wrong_attempts: 0,
      last_login_ip: ip,
      last_login_at: new Date(),
    });

    res.json({
      success: true,
      message: "Login successful",
      token,
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        status: admin.status,
      },
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
