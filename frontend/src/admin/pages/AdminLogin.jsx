import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ReCAPTCHA from "react-google-recaptcha";
import axios from "axios";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [recaptchaToken, setRecaptchaToken] = useState("");
  const navigate = useNavigate();

  const handleRecaptchaChange = (value) => {
    setRecaptchaToken(value);
  };
const handleRecaptchaExpired = () => {
  setRecaptchaToken("");
  alert("reCAPTCHA expired. Please verify again.");
};

 
  const handleLogin = async (e) => {
  e.preventDefault();

  if (!recaptchaToken) {
    alert("Please complete the reCAPTCHA.");
    return;
  }

  console.log("Sending reCAPTCHA token:", recaptchaToken); // 🔍 Log this

  try {
    const res = await axios.post("http://localhost:5000/api/auth/login", {
      email,
      password,
      recaptchaToken,
    });

    const { token } = res.data;
    localStorage.setItem("admin-token", token);
    navigate("/admin/dashboard");
  } catch (err) {
    alert(err.response?.data?.message || "Login failed.");
  }
};


  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleLogin}
        className="bg-white p-8 rounded shadow-md w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">Admin Login</h2>
        <div className="  text-center">admin@example.com  admin123 </div>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-4 p-3 border border-gray-300 rounded"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-4 p-3 border border-gray-300 rounded"
          required
        />

        {/* 🧩 Google reCAPTCHA */}
        {/* sitekey  - 6Lf9pEUrAAAAAB1shAn0RzdDkUcBrd6OHWAhcLDy */}
        {/* secrate key-  6Lf9pEUrAAAAAHmA9pQ3x24Sjwr-LMbsrdlAOmLa */}
        {/* <ReCAPTCHA
          sitekey="6Lf9pEUrAAAAAB1shAn0RzdDkUcBrd6OHWAhcLDy"
          onChange={handleRecaptchaChange}
          className="mb-4"
        /> */}

<ReCAPTCHA
  sitekey="6LcuyUYrAAAAADJLnR11eY0emwuMZbZqmBk5cXhd"
  onChange={handleRecaptchaChange}
  onExpired={handleRecaptchaExpired} // ⏰ Add this
  className="mb-4"
/>
{/* {recaptchaToken && (
  <div className="text-xs text-gray-500 break-words">
    reCAPTCHA token: {recaptchaToken}
  </div>
)} */}

        <button
          type="submit"
          className="w-full bg-pink-600 hover:bg-pink-700 text-white p-3 rounded"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default AdminLogin;
