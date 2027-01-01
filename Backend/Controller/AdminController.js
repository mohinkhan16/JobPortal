import mongoose from "mongoose";
import User from "../model/UserModel.js";
import Job from "../model/JobModel.js";
import Application from "../model/ApplicationModel.js"
import HttpError from "../middleware/HttpError.js";

const getAllUsers = async(req,res,next)=>{
    try {
        const {role,search}= req.query;

        const Query={};

        if(role === "candidate" || role ==="recruiter" || role ==="admin"){
            Query.role=role;
        }

        if(search){
            Query.$or=[
                {name:{$regex:search,$options:"i"}},
             {email:{$regex:search,$options:"i"}},
             {companyName:{$regex:search,$options:"i"}},
            ];
        }
        const users = await User.find(Query).sort({createdAt:-1});
        const totalUsers = await User.countDocuments(Query);

        res.status(200).json({
            success:true,
            message:"user data found",
            totalUsers,
            users
        })
    } catch (error) {
        return next(new HttpError(error.message,500))
    }
}


const deleteUser = async (req,res,next) =>{
    try {
        const {id}= req.params;

        if(!mongoose.Types.ObjectId.isValid(id)){
            return next(new HttpError("invalid user id",400))
        }

        if(req.user._id.toString()===id){
            return next(new HttpError("admin cannot delete own account",400))
        }

        const user = await User.findById(id);

        if(!user){
            return next(new HttpError("user not found",404))
        }

        if(user.role === "recruiter"){
            const jobs= await Job.find({recruiter:user._id});
            const jobIds = jobs.map((j)=>j._id);
            await Application.deleteMany({job:{$in:jobIds} });
            await Job.deleteMany({recruiter:user._id})
        }

        if(user.role === "candidate"){
            await Application.deleteMany({ candidate:user._id});
        }

        await user.deleteOne();
        res.status(200).json({
            success:true,
         message:"user deleted successfully",
        })
    } catch (error) {
         return next(new HttpError(error.message,500))
         
    }
}

const getAllApplications = async(req,res,next)=>{
    try {
        const applications= await Application.find()
        .populate("candidate","name email phone")
            .populate("job","title company location jobType")
            .sort({appliedAt:-1})

            res.status(200).json({
                success:true,
                count:applications.length,
                applications
            })
            } catch (error) {
        next(new HttpError(error.message,500))
    }
}

const deleteJob=async (req,res,next)=>{
    try {
      const {id}= req.params;

        if(!mongoose.Types.ObjectId.isValid(id)){
            return next(new HttpError("invalid job id",400))
        }

        const job = await Job.findById(id);

        if(!job){
            return next(new HttpError("job not found",404))
        }

        await Application.deleteMany({job:job._id});
        await Job.findByIdAndDelete(id);

        res.status(200).json({
            success:true,
            message:"job deleted successfully"
        })
    } catch (error) {
         next(new HttpError(error.message,500))
    }
}


export default {getAllUsers,deleteUser,getAllApplications,deleteJob}