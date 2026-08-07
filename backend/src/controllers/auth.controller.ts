import { Request, Response } from "express"

export const signup = async (req: Request, res: Response) =>{
    res.send("EITA bixo sabido")
}

export const login = async (req: Request, res: Response) =>{
    res.send("É NADA")
}

export const signout = async (req: Request, res: Response) =>{
    res.send("EU SABO MT")
}