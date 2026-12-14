import mongoose from "mongoose"
import dns from 'node:dns'

dns.setServers(["8.8.8.8", "8.8.4.4"]);



const connectDB = async () => {
    try {
        console.log("Starting MongoDB connection...");

        if (mongoose.connection.readyState === 1) {
            console.log("MongoDB already connected");
            return;
        }

        await mongoose.connect(process.env.MONGODB_URL, {
            dbName: "dreamstay",
            serverSelectionTimeoutMS: 10000
        });

        console.log("Database connected successfully");

        console.log("Database name:", mongoose.connection.name);
        console.log("Database host:", mongoose.connection.host);
        console.log("MongoDB readyState:", mongoose.connection.readyState);

    } catch (error) {
        console.error("MongoDB connection error:", error.message);
        throw error;
    }
};

export default connectDB;