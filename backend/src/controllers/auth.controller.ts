import { Request, Response } from "express"
import bcrypt from "bcrypt";

import { User } from "../models/user.model.js"
import { generateToken } from "../utils/generateToken.js";

export const signup = async (req: Request, res: Response) => {
    const { name, email, password } = req.body

    try {
        if (!name || !email || !password) {
            return res.status(400).json({
                message: "Todos os campos devem ser preenchidos"
            });
        }

        const userExists = await User.findOne({ email })

        if (userExists) {
            console.log("email ja esta sendo usado")
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = new User({
            name,
            email,
            password: hashedPassword
        })

        await user.save()
        generateToken(res, user._id)

        res.status(201).json({
            succes: true,
            message: "User criado com sucesso.",
            user
        })
    } catch (error) {
        console.error("Error message:", error)
    }
}

export const login = async (req: Request, res: Response) => {
    const { email, password } = req.body;

    try {
        if (!email || !password) {
            return res.status(400).json({
                message: "Todos os campos devem ser preenchidos"
            });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({ message: "credencial invalida" })
        }

        const validPassword = await bcrypt.compare(password, user.password)

        if (!validPassword) {
            return res.status(400).json({ message: "credencial invalida" })
        }

        generateToken(res, user._id)

        return res.status(200).json({
            message: "Login realizado com sucesso"
        });
    } catch (error) {
        console.error("Error message:", error)
    }
}

export const signout = async (req: Request, res: Response) => {
    try {
        res.clearCookie("token")

        return res.status(200).json({
            message: "Logout realizado com sucesso"
        });
    } catch (error) {
       console.error("Error message:", error) 
    }
}

export const check = (req:Request, res: Response) =>{
    try {
        
    } catch (error) {
        console.error("Error message:", error) 
    }
}