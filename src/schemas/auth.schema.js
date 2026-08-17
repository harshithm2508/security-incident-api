import { z } from "zod";
import USER_ROLES from "../constants/roles.js";

export const registerSchema = z.object({
    name: z.string().trim().min(1),
    email: z.email().toLowerCase(),
    password: z.string().min(8),
    role: z.enum(Object.values(USER_ROLES)).optional()
});