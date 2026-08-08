import express from "express";
import { login, signout, signup } from "../controllers/auth.controller.js";
import { protectRoute } from "../middleware/auth.js";

const router = express.Router();

router.post("/signup", signup)
router.post("/login", login)
router.get("/signout", signout)

router.get("/check", protectRoute , (req, res) =>{
    res.send({
        success: true,
        user: req.user
    })
})

export default router;