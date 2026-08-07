import express from "express";
import { login, signout, signup } from "../controllers/auth.controller.js";

const router = express.Router();

router.get("/signup", signup)
router.get("/login", login)
router.get("/signout", signout)

export default router;