import mongoose from "mongoose";
import dns from "node:dns";

if (process.env.NODE_ENV !== "production") {
    dns.setServers(["8.8.8.8", "8.8.4.4"]);
}

export const connectDB = async () => {
    try {
        const uri = process.env.MONGODB_URI;

        if (!uri) {
            throw new Error("MONGODB_URI is not defined");
        }

        await mongoose.connect(uri);
        console.log("DB Connected");

    } catch (error) {
        console.error("DB Connection Error:", error.message);
        throw error;
    }
};