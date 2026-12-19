
import mongoose from "mongoose";

const testResultSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        wpm: {
            type: Number,
            required: true,
            min: 0
        },

        accuracy: {
            type: Number,
            required: true,
            min: 0,
            max: 100
        },

        duration: {
            type: Number,
            enum: [15, 30, 60, 120],
            required: true
        },

        testMode: {
            type: String,
            enum: ["words", "paragraph"],
            required: true
        },

        correctChars: {
            type: Number,
            required: true,
            min: 0
        },

        incorrectChars: {
            type: Number,
            required: true,
            min: 0
        }
    },
    {
        timestamps: true
    }
);

const TestResult = mongoose.model(
    "TestResult",
    testResultSchema
);

export default TestResult;
