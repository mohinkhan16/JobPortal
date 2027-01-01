import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema({
    candidate:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    job:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Job",
        required:true
    },
    resume:{
        type:String,
        required:true
    },
    status:{
        type:String,
        enum:["Pending","Rejected","Selected"],
        default:"Pending",
    },
    appliedAt:{
        type:Date,
        default:Date.now,
    }

});

const application = mongoose.model("Application",applicationSchema);

export default application