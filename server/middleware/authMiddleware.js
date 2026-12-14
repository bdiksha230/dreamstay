import User from '../models/User.js';
import { getAuth } from '@clerk/express';

// Check user authentication
export const protect = async (req, res, next) => {
    try {
        const { userId } = getAuth(req);

        if (!userId) {
            return res.status(401).json({
                success: false,
                message: "Not authenticated"
            });
        }

        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        console.log("Clerk User ID:", userId);
        console.log("MongoDB User Found:", !!user);

        req.user = user;
        next();

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
