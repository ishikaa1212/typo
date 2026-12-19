
import User from "../models/user.model.js";
import bcrypt from "bcrypt";

// Temporary test controller
const testController = (req, res) => {
    res.status(200).json({
        success: true,
        message: "User controller is working!"
    });
};

// Register user controller
const registerUser = async (req, res) => {
    try {
        // Get registration details
        const { username, email, password } = req.body;

        // Check required fields
        if (!username || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        // Normalize username and email
        const normalizedUsername = username.trim().toLowerCase();
        const normalizedEmail = email.trim().toLowerCase();

        // Check for existing user
        const existingUser = await User.findOne({
            $or: [
                { username: normalizedUsername },
                { email: normalizedEmail }
            ]
        });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "Username or email already exists"
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const user = await User.create({
            username: normalizedUsername,
            email: normalizedEmail,
            password: hashedPassword
        });

        // Send success response
        return res.status(201).json({
            success: true,
            message: "User registered successfully",
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        });

    } catch (error) {
        console.error("Registration error:", error);

        return res.status(500).json({
            success: false,
            message: "Something went wrong"
        });
    }
};


// Login user controller
const loginUser = async (req, res) => {
    try {
        const { identifier, password } = req.body;

        // Check required fields
        if (!identifier || !password) {
            return res.status(400).json({
                success: false,
                message: "Username/email and password are required"
            });
        }

        // Find user by username OR email
        const user = await User.findOne({
            $or: [
                { username: identifier.trim().toLowerCase() },
                { email: identifier.trim().toLowerCase() }
            ]
        });

        // Check if user exists
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid username/email or password"
            });
        }

        // Compare entered password with stored hashed password
        const isPasswordCorrect = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordCorrect) {
            return res.status(401).json({
                success: false,
                message: "Invalid username/email or password"
            });
        }

        // Login successful
        return res.status(200).json({
            success: true,
            message: "Login successful",
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        });

    } catch (error) {
        console.error("Login error:", error);

        return res.status(500).json({
            success: false,
            message: "Something went wrong"
        });
    }
};


export { testController, registerUser , loginUser };
