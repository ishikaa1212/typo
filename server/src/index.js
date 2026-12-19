
import dotenv from "dotenv";
dotenv.config();

import app from "./app.js";
import connectDB from "./config/db.js";

const PORT = process.env.PORT || 5000;

connectDB()
    .then(() => {
        const server = app.listen(PORT, () => {
            console.log(`Server running on port: ${PORT}`);
            console.log("Actual address:", server.address());
        });

        server.on("error", (error) => {
            console.log("SERVER ERROR:", error);
        });
    })
    .catch((error) => {
        console.log("Database connection error:", error);
    });
