import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js";

export const protectRoute = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const token = req.cookies.jwt

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "não autorizado"
            })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as jwt.JwtPayload & {id: string}

        if (!decoded) {
            return res.status(401).json({
                success: false,
                message: "não autorizado"
            })
        }

        const currentUser = await User.findById(decoded.id)

        req.user = currentUser;

        next()
    } catch (error) {

    }
}