import express from"express";

import AdminController from "../Controller/AdminController.js";
import auth from "../middleware/auth.js";
import checkRole from "../middleware/checkRole.js"

const router = express.Router();

router.get("/users",auth,checkRole("admin"),AdminController.getAllUsers);

router.delete("/users/:id",auth,checkRole("admin"),AdminController.deleteUser);
router.get("/applications",auth,checkRole("admin"),AdminController.getAllApplications);

router.delete("/job/:id",auth,checkRole("admin"),AdminController.deleteJob);

export default router