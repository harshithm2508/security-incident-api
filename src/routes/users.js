import express from 'express';
import bcrypt from 'bcrypt';
import { z } from 'zod';
import USER_ROLES from '../constants/roles.js';
import User from '../models/user.model.js';
import 'dotenv/config'
import jwt from 'jsonwebtoken';

export const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET;

if(!JWT_SECRET){
    throw new Error("JWT_SECRET is not configured")
}

router.post('/register', async (req, res) => {
    try{

        const { data, success, error } = UserSchema.safeParse(req.body);

        if(!success){
            return res.status(400).json({
                success: false,
                message: "Validation failed",
                errors: error.issues
            });
        }

        const existingUser = await User.findOne({email: data.email});

        if(existingUser){
            return res.status(409).json({
                message: "Email already registered"
            })
        }

        data.password = await bcrypt.hash(data.password, 10);

        const user = await User.create(data);
        
        const accessToken = jwt.sign({
            sub: user._id,
            role: user.role
        }, JWT_SECRET, {
            expiresIn: "15m"
        })

        res.status(201).json({
            success: true,
            message: "User created successfully",
            data: {
                "user": {
                    id: user._id,
                    name: user.name,
                    email: user.email, 
                    role: user.role
                },
                "accessToken": accessToken,
            }
        });
    }
    catch (err) {
        if(err.code === 11000){
            return res.status(409).json({
                message: "Email already exists"
            })
        }

        return res.status(500).json({
            message: err.message
        })
    }
})

const UserSchema = z.object({
    name: z.string().trim().min(1),
    email: z.email().toLowerCase(),
    password: z.string().min(8),
    role: z.enum(Object.values(USER_ROLES)).optional()
});