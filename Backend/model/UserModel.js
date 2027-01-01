import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const userSchema = new mongoose.Schema(
    {
        name:{
            type:String,
            required:true,
            trim:true
        },
        email:{
            type:String,
            required:true,
            trim:true,
            lowercase:true,
            unique:true
        },
        password:{
            type:String,
            required:true,
            trim:true
        },
        phone:{
            type:String,
            default:"",
            trim:true
        },
        role:{
            type:String,
            enum:["candidate","recruiter","admin"],
            default:"candidate"
        },
        skills:{
            type:[String],
            default:[],
        },
        resume:{
            type:String,
            default:"",
        },
        companyName:{
            type:String,
            default:"",
            trim:true,
        },
        companyDescription:{
            type:String,
            default:"",
            trim:true,
        },
        companyLocation:{
            type:String,
            default:"",
            trim:true
        },
        tokens:[
            {
                token:{
                    type:String,
                    required:true
                }
            }
        ],
    },{
        timestamps:true
    }
);

userSchema.pre("save",async function(){
    const user = this ;
    if(user.isModified("password")){
        user.password = await bcrypt.hash(user.password,10);
    }
})

//user for login ...
userSchema.statics.findByCredential = async function (email,password) {
    try {
        const user = await this.findOne({email:email.toLowerCase().trim()});

        if(!user){
            throw new Error("unable to login")
        }

        const isMatched = await bcrypt.compare(password,user.password);

        if(!isMatched){
            throw new Error("unable to login")
        }
        return user;
    } catch (error) {
     throw new Error(error.message)   
    }
};

//for auth token
userSchema.methods.generateAuthToken = async function(){
    try {
        const user = this;

        const token = jwt.sign(
            {
                _id:user._id.toString()},
                process.env.JWT_SECRET,
                {expiresIn:"7d"}
        );

        if(!token){
            throw new Error ("failed to generate auth token")
        }

        user.tokens = user.tokens.concat({token});

        await user.save();
        return token;

    } catch (error) {
        throw new Error(error.message);
    }
}

//hideing password
userSchema.methods.toJSON = function(){
    const user = this;
    const userObject= user.toObject();

    delete userObject.password;
    delete userObject.tokens;

    return userObject;
}

const User = mongoose.model("User",userSchema);
export default User;