import mongoose from "mongoose";
import config from "./config.js";

async function connectDB() {
    try {
        await mongoose.connect(config.MONGO_URI);
        console.log("Connected to DB");
    } catch (error) {
        console.error("Failed to connect to MongoDB:", error.message);
        console.error("Check your internet connection and DNS settings (try Google DNS 8.8.8.8)");
        process.exit(1);
    }
}

export default connectDB;