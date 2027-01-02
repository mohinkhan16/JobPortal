import modelUser from "../model/UserModel.js";
import HttpError from "../middleware/HttpError.js";

const register = async (req,res,next)=>{
    try {
        const {name,email,password,phone,role,companyName} = req.body || {};

        if(!email){
            return next(new HttpError("email is required",400));
        }

        const existinguser = await modelUser.findOne({email:email.toLowerCase().trim()});

        if(existinguser){
            return next(new HttpError("email already registered",409));
        }

        const newUser = new modelUser({
            name,
            email,
            password,
            phone,
            role:role||"candidate",
            companyName:role === "recruiter" ? companyName || "":"",
        });

        await newUser.save();

        const token = await newUser.generateAuthToken();

        res.status(201).json({
            success:true,
            message:"new User added",
            user:newUser,
            token
        })
    } catch (error) {
        next (new HttpError(error.message,500));
    }
}


const login = async (req,res,next)=>{
    try {
        const {email,password}= req.body || {};

        if(!email || !password){
            return next(new HttpError("email and password are required",400));
        }

        const normalizedEmail = email.toLowerCase().trim();
        const envAdminEmail = process.env.ADMIN_EMAIL?.toLowerCase().trim();
        const envAdminPassword = process.env.ADMIN_PASSWORD?.trim();

        let user;

        if(
            envAdminEmail &&
            envAdminPassword &&
            normalizedEmail === envAdminEmail &&
            String(password).trim() === envAdminPassword
        ){
            user = await modelUser.findOne({email:envAdminEmail});
            if(!user){
                user = new modelUser({
                    name:process.env.ADMIN_NAME?.trim() || "Admin",
                    email:envAdminEmail,
                    password:envAdminPassword,
                    phone:process.env.ADMIN_PHONE?.trim() || "",
                    role:"admin",
                });
                await user.save();
            }else if(user.role !== "admin"){
                user.role = "admin";
                await user.save();
            }
        }else{
            user = await modelUser.findByCredential(email,password);
        }

        if(!user){
            return next(new HttpError("unable to login",401));
        }

        const token = await user.generateAuthToken();

        res.status(200).json({
            success:true,
            message:"user logged in successfully",
            user,
            token
        });
    } catch (error) {
        next(new HttpError(error.message,401))
    }
}

const authLogin= async (req,res,next)=>{
    const user=req.user;
    res.status(200).json({
        success:true,
        message:"auth login successfully",
        user
    })
}

const logout = async(req,res,next)=>{
    try {
        const user = req.user;

        user.tokens = user.tokens.filter((t)=>t.token !== req.token);
        await user.save();

        res.status(200).json({
            success:true,
            message:"user logout successfully"
        })
    } catch (error) {
       next(new HttpError(error.message,500)) 
    }
}

const updateUser = async (req,res,next)=>{
    try {
        const user = req.user;

        const updates = Object.keys(req.body || {});

        let allowedFields = ["name","phone"];

        if(user.role==="candidate"){
            allowedFields.push("skills");
        }

        if(user.role === "recruiter"){
            allowedFields.push("companyName","companyDescription","companyLocation");
        }

        const isValidUpdate = updates.every((field)=>
        allowedFields.includes(field));

        if(!isValidUpdate){
            return next(new HttpError("only allowed fields can be updated",400));
        }

        if(req.file && user.role === "candidate"){
            user.resume = req.file.path;
        }

        updates.forEach((field)=>{
            if(field === "skills"){
                user.skills = String(req.body.skills)
                .split(",")
                .map((s)=>s.trim())
                .filter(Boolean);
            }else{
                user[field]= req.body[field];
            }
        });

        await user.save();

        res.status(200).json({
            success:true,
            message:"user updated successfully",
            user
        });

    } catch (error) {
        next (new HttpError(error.message,500))
    }
}



export default {register,login,authLogin,logout,updateUser}