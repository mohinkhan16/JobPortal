import express from "express"
import userController from "../Controller/userController.js";
import auth from "../middleware/auth.js"
import upload from "../middleware/upload.js";

const router = express.Router();

router.post ("/register",userController.register);
router.post("/login",userController.login);

router.get("/me",auth,userController.authLogin);
router.post("/logout",auth,userController.logout);
router.put("/profile",auth,upload.single("resume"),userController.updateUser);


export default router;