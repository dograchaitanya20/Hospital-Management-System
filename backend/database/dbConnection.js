import mongoose from "mongoose";

export const dbConnection = async () => {
  try {
    const uri = process.env.MONGO_URI;

    if (!uri) {
      throw new Error("MongoDB URI is undefined. Check your .env file.");
    }

    // Connect to MongoDB (no deprecated options)
    await mongoose.connect(uri);

    console.log("Connected to database successfully!");
  } catch (error) {
    console.error("Database connection failed:");
    console.error(error.message);
    process.exit(1); // Stop the server if DB connection fails
  }
};
