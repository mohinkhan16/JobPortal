import express from "express";
import JobController from "../Controller/JobController.js";
import auth from "../middleware/auth.js";
import validate from "../middleware/validate.js"
import checkRole from "../middleware/checkRole.js";
import { addJobSchema } from "../validation/jobSchema.js";


const router = express.Router();

router.get("/",JobController.getAllJobs);
router.post("/",auth,checkRole("recruiter"),validate(addJobSchema),JobController.addJob);
router.get("/myjobs",auth,checkRole("recruiter"),JobController.getMyJob);
router.get("/:id",JobController.getJobById);
router.put("/:id",auth,checkRole("recruiter","admin"),JobController.updatejob);
router.delete("/:id",auth,checkRole("recruiter","admin"),JobController.deleteJob);

export default router;