import express from "express";
import ApplicationController from "../Controller/ApplicationController.js";
import auth from "../middleware/auth.js";
import checkRole from "../middleware/checkRole.js";
import upload from "../middleware/upload.js";
import {updateSchema} from "../validation/applicationSchema.js";
import validate from "../middleware/validate.js";

const router = express.Router();
router.post("/",auth,checkRole("candidate"),upload.single("resume"),ApplicationController.applyJob);
router.get("/my-application",auth,checkRole("candidate"),ApplicationController.getMyApplication);
router.get("/job/:jobId",auth,checkRole("recruiter","admin"),ApplicationController.getJobApplications);
router.put("/:id/status",auth,checkRole("recruiter","admin"),
validate(updateSchema),ApplicationController.updateStatus);


export default router;