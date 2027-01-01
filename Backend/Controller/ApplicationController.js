import mongoose from "mongoose";
import ApplicationModel from "../model/ApplicationModel.js";
import JobModel from "../model/JobModel.js";
import HttpError from "../middleware/HttpError.js";

const applyJob = async(req,res,next)=>{
    try {
        const {jobId} = req.body || {};

        if(!jobId || !mongoose.Types.ObjectId.isValid(jobId)){
            return next(new HttpError("valid job id is required",400))
        }

        const job = await JobModel.findById(jobId);

        if(!job){
            return next(new HttpError("job not found",404))
        }
        const alreadyApplied = await ApplicationModel.findOne({
            candidate:req.user._id,
            job:jobId,
        })

        if(alreadyApplied){
            return next(new HttpError("you already applied",409))
        }

        const resumePath= req.file ?req.file.path :req.user.resume;

        if(!resumePath){
            return next(new HttpError("please add your resume",400))
        }

        const newApplication = new ApplicationModel({
            candidate:req.user._id,
            job:jobId,
            resume:resumePath,
        });
        await newApplication.save();

        res.status(201).json({
            success:true,
            message:"application submitted",
            application:newApplication
        })
    } catch (error) {
       next(new HttpError(error.message,500))
    }
}

const getMyApplication = async (req,res,next)=>{
    try {
        const applications=await ApplicationModel.find({
            candidate:req.user._id,
        })
        .populate("job","title company location salary jobType experience")
        .sort({appliedAt:-1});

        res.status(200).json({
            success:true,
            count:applications.length,
            applications,
        })
    } catch (error) {
         next(new HttpError(error.message,500))
    }
}

const getJobApplications = async(req,res,next)=>{
    try{
        const {jobId}=req.params;

        if(!mongoose.Types.ObjectId.isValid(jobId)){
            return next(new HttpError("invalid job id",400))
        }

        const job = await JobModel.findById(jobId);

        if(!job){
            return next(new HttpError("job not found",404))
        }

        if(
            job.recruiter.toString()!== req.user._id.toString()&&
            req.user.role !=="admin"
        ){
            return next(new HttpError("forbidden access denied",403))
        }

        const applications = await ApplicationModel.find({job:jobId})
        .populate("candidate","name email phone skills resume")
        .sort({appliedAt:-1})

        res.status(200).json({
            success:true,
            job,
            count : applications.length,
            applications
        })
    }catch(error){
            next(new HttpError(error.message,500))
    }
}

const updateStatus = async (req,res,next)=>{
    try {
        const {id}= req.params;
        const { status}=req.body || {};

        if(!mongoose.Types.ObjectId.isValid(id)){
            return next(new HttpError("invalid application id",400))
        }

        const application = await ApplicationModel.findById(id).populate("job");

        if(!application){
            return next(new HttpError("Application not found",404))
        };

        if(!application.job){
            return next(new HttpError("Associated job not found",404))
        }

        if(
            application.job.recruiter.toString() !== req.user._id.toString()&&
            req.user.role !== "admin"
        ){
            return next(new HttpError("forbidden access denied",403))
        }
        application.status=status;
        await application.save();

        res.status(200).json({
            success:true,
            message:"Application status updated",
            application
        })
        
    } catch (error) {
       next(new HttpError(error.message,500)) 
    }
}

export default{applyJob,getMyApplication,getJobApplications,updateStatus}