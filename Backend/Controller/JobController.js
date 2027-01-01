import mongoose from "mongoose";
import JobModel from "../model/JobModel.js";
import HttpError from "../middleware/HttpError.js";
import ApplicationModel from "../model/ApplicationModel.js"

const addJob =  async (req,res,next)=>{

    try {
        const {
            title,
            company,
            description,
            location,
            salary,
            jobType,
            experience,
            skills,
        }= req.body || {};

        let skillsList=[];
        if(Array.isArray(skills)){
            skillsList = skills;
        }else if(skills){
            skillsList= String(skills)
            .split(",")
            .map((s)=>s.trim())
            .filter(Boolean)
        }

        const newJob = new JobModel({
            title,
            company:company || req.user.companyName,
            description,
            location,
            salary,
            jobType,
            experience,
            skills:skillsList,
            recruiter:req.user._id,
        });

        await newJob.save();
        res.status(201).json({
            success:true,
            message:"new job added successfully",
            job:newJob
        });
    } catch (error) {
        next(new HttpError(error.message,500))
    }
}

const getMyJob = async (req,res,next)=>{
    try{
        const jobs = await JobModel.find({
            recruiter:req.user._id
        }).sort({
            createdAt:-1,
        });

        const jobList=[];

        for(let i=0;i<jobs.length;i++){
            const obj = jobs[i].toObject();
            obj.applicantCount = await ApplicationModel.countDocuments({
                job:jobs[i]._id,
            });
            jobList.push(obj);
        }
        res.status(200).json({
            success:true,
            count:jobList.length,
            jobs:jobList
        });

    }catch(error){
        next(new HttpError(error.message,500))
    }
}

const updatejob = async(req,res,next)=>{
    try {
        const {id}= req.params;

        if(!mongoose.Types.ObjectId.isValid(id)){
            return next(new HttpError("invalid job",400));
        }

        const jobUpdate=await JobModel.findById(id);

        if(!jobUpdate){
            return next(new HttpError("job data not found by this id",404))
        }

        if(jobUpdate.recruiter.toString() !== req.user._id.toString() && req.user.role !== "admin"){
            return next(new HttpError("only job owner can update",403))
        }
        
        const updates = Object.keys(req.body || {});

        const allowedUpdate=[
             "title",
            "company",
            "description",
            "location",
            "salary",
            "jobType",
            "experience",
            "skills",
        ];

        const isValidUpdates = updates.every((field)=>
        allowedUpdate.includes(field));

        if(!isValidUpdates){
            return next(new HttpError("only allowed fields can be updated",400))
        }

        updates.forEach((update)=>{
            if(update === "skills"){
                if(Array.isArray(req.body.skills)){
                    jobUpdate.skills = req.body.skills
                }else{
                    jobUpdate.skills = String(req.body.skills)
                    .split(",")
                    .map((s)=>s.trim())
                    .filter(Boolean);
                }
            }else{
                jobUpdate[update]=req.body[update];
            }
        });

        await jobUpdate.save();

        res.status(200).json({
            success:true,
            message:"job updated successfully",
            job:jobUpdate
        })
    } catch (error) {
        next(new HttpError(error.message,500))
    }
}


const deleteJob = async (req,res,next)=>{
    try {
        const {id}= req.params;

        if(!mongoose.Types.ObjectId.isValid(id)){
            return next(new HttpError("invalid job id",400));
        }

        const job = await JobModel.findById(id);
        
        if(!job){
            return next(new HttpError("job not found",404));
        }

        if(
            job.recruiter.toString() !== req.user._id.toString() &&
            req.user.role !== "admin"
        ){
            return next(new HttpError("only job owner can delete",403));
        }

        await ApplicationModel.deleteMany({job:job._id});
        await JobModel.findByIdAndDelete(id);

        res.status(200).json({
            success:true,
            message:"job deleted successfully"
        })
    } catch (error) {
        next(new HttpError(error.message,500))
        
    }
}



const getAllJobs = async (req, res, next) => {
    try {
        const { search, location, jobType } = req.query;
        const query = {};

        if (search) {
            query.$or = [
                { title: { $regex: search, $options: "i" } },
                { company: { $regex: search, $options: "i" } },
                { skills: { $regex: search, $options: "i" } },
            ];
        }

        if (location) {
            query.location = { $regex: location, $options: "i" };
        }

        if (jobType) {
            query.jobType = jobType;
        }

        const jobs = await JobModel.find(query).sort({ createdAt: -1 });
        res.status(200).json({
            success: true,
            count: jobs.length,
            jobs,
        });
    } catch (error) {
        next(new HttpError(error.message, 500));
    }
};

const getJobById = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return next(new HttpError("invalid job id", 400));
        }

        const job = await JobModel.findById(id).populate(
            "recruiter",
            "name email companyName"
        );

        if (!job) {
            return next(new HttpError("job not found", 404));
        }

        res.status(200).json({
            success: true,
            job,
        });
    } catch (error) {
        next(new HttpError(error.message, 500));
    }
};

export default {addJob,getAllJobs,getJobById,updatejob,getMyJob,deleteJob}