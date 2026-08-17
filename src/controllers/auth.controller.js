import bcrypt from "bcrypt";
import User from "../models/user.model.js";
import { registerSchema } from "../schemas/auth.schema.js";
import { generateAccessToken } from "../utils/jwt.js";

export const registerUser = async (req, res) => {
    try {

        const { data, success, error } = registerSchema.safeParse(req.body);

        if (!success) {
            return res.status(400).json({
                success: false,
                message: "Validation failed",
                errors: error.issues
            });
        }

        const existingUser = await User.findOne({
            email: data.email
        });

        if (existingUser) {
            return res.status(409).json({
                message: "Email already registered"
            });
        }

        data.password = await bcrypt.hash(data.password, 10);

        const user = await User.create(data);

        const accessToken = generateAccessToken(user);

        return res.status(201).json({
            success: true,
            message: "User created successfully",
            data: {
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    role: user.role
                },
                accessToken
            }
        });

    } catch (err) {

        if (err.code === 11000) {
            return res.status(409).json({
                message: "Email already exists"
            });
        }

        return res.status(500).json({
            message: err.message
        });
    }
};