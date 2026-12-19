
import mongoose from "mongoose";

const lessonSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            required: true
        },

        level: {
            type: String,
            enum: ["beginner", "intermediate", "advanced"],
            required: true
        },

        category: {
            type: String,
            enum: ["home-row", "words", "sentences", "paragraphs"],
            required: true
        },

        content: {
            type: String,
            required: true
        },

        isActive: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true
    }
);

const Lesson = mongoose.model("Lesson", lessonSchema);

export default Lesson;
