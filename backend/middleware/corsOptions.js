// middleware/corsOptions.js
// const allowedOrigins = [
// //   "https://yourwebsite.com",
// //   "https://www.yourwebsite.com",
//   "http://localhost:5173", // for development (optional)
// ];

const allowedOrigins = [
  process.env.CLIENT_URL || "http://localhost:5173",
  "https://yourwebsite.com",
];
export const corsOptions = {
  origin: function (origin, callback) {
    // console.log(origin)
    // Allow requests with no origin (like mobile apps or curl)
    if (!origin) return callback(null, true);
    if (allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  methods: ["GET"], // Limit to GET requests only
};