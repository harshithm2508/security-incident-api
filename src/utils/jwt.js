import jwt from "jsonwebtoken";
import "dotenv/config";

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
    throw new Error("JWT_SECRET is not configured");
}

export const generateAccessToken = (user) => {
    return jwt.sign(
        {
            sub: user._id,
            role: user.role
        },
        JWT_SECRET,
        {
            expiresIn: "15m"
        }
    );
};