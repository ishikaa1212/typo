
import mongoose from "mongoose";

const connectDB = async () => {
    try {
        const connectionInstance = await mongoose.connect(
            process.env.MONGODB_URI
        );

        console.log(
            `MongoDB connected: ${connectionInstance.connection.host}`
        );

    } catch (error) {
        console.log("MongoDB connection failed:", error.message);

        if (error.reason?.servers) {
            for (const [address, server] of error.reason.servers) {
                console.log("\nServer:", address);
                console.log("Error:", server.error?.message);
            }
        }

        process.exit(1);
    }
};

export default connectDB;
