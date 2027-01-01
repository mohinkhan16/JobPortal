import multer from "multer";
import cloudinary from "../config/cloudinary.js";
import HttpError from "./HttpError.js";
import {CloudinaryStorage} from "multer-storage-cloudinary"

const storage = new CloudinaryStorage({
    cloudinary,
    params:async(req,file)=>{
        return{
            folder:"dagtefhdu",
            resource_type:"raw",
            allowed_formats:["pdf"],
            public_id:`resume-${Date.now()}.pdf`
        };
    },
});

const upload = multer({
    storage,
    limits:{
        fileSize:5*1024*1024,
    },
    fileFilter:(req,file,cb)=>{
        if(file.mimetype !== "application/pdf"){
            return cb(new HttpError("only pdf can be upload",400),false);
        }
        cb(null,true);
    }
})

export default upload;