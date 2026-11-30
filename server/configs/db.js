import mongoose from "mongoose"
import dns from 'node:dns'

dns.setServers(["8.8.8.8", "8.8.4.4"]);

 

const connectDB = async () => {
    try {
        if (mongoose.connection.readyState === 1) {
            return;
        }

        await mongoose.connect(process.env.MONGODB_URL, {
            dbName: "dreamstay",
            serverSelectionTimeoutMS: 10000
        });

        console.log("Database connected successfully");

    } catch (error) {
        console.error("MongoDB connection error:", error.message);
        throw error;
    }
};

export default connectDB;