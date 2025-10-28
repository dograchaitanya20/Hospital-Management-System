import app from "./app.js";
import cloudinary from "cloudinary";
import cors from "cors";

// ✅ Cloudinary configuration (optional)
cloudinary.v2.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// ✅ Enable CORS for frontend
app.use(
  cors({
    origin: "http://localhost:5173", // Vite frontend port
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.options("*", cors());

// ✅ Server port
const PORT = process.env.PORT || 5000;

// ✅ Start server
const server = app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});

// ✅ Handle port errors
server.on("error", (err) => {
  if (err && err.code === "EADDRINUSE") {
    console.error(`Port ${PORT} is already in use.`);
    const fallback = Number(PORT) + 1;
    console.log(`Attempting fallback port ${fallback}...`);
    const fallbackServer = app.listen(fallback, () => {
      console.log(`✅ Server running on fallback port ${fallback}`);
    });
    fallbackServer.on("error", (err2) => {
      console.error("Fallback port failed:", err2);
      process.exit(1);
    });
  } else {
    console.error("Server error:", err);
    process.exit(1);
  }
});
