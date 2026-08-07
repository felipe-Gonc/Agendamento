import express from "express";
import dotenv from "dotenv"
import connectDB from "./db/connectDB.js";

import authRoute from "./routes/auth.route.js"

const app = express();
dotenv.config()

const PORT = process.env.PORT || 5000;

app.use(express.json())

app.use("/api/auth", authRoute);

app.listen(PORT, () => {
    connectDB()
    console.log("Servidor rodando na porta 5000")
})