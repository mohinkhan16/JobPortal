import express from "express"
import dotenv from "dotenv";
dotenv.config({path:"./.env"});
import cors from "cors";
import hpp from "hpp";
import helmet from "helmet"
import rateLimiter from "express-rate-limit"

import userRouter from "./router/userRouter.js";
import adminRouter from "./router/adminRouter.js"
import jobRouter from "./router/jobRouter.js";
import applicationRouter from "./router/AppicationRouter.js"
import connectDB from "./config/db.js";
import HttpError from "./middleware/HttpError.js";


const app = express();
app.use(express.json());
app.use(cors());
app.use(hpp());
app.use(helmet({crossOriginResourcePolicy:{policy:"cross-origin"}}));
app.use(rateLimiter({
        windowMs:15*60*1000,
        max:300,
}))


//for routes
app.use("/api/auth",userRouter);
app.use("/api/job",jobRouter)
app.use("/api/application",applicationRouter);
app.use("/api/admin",adminRouter);


app.get("/",(req,res)=>{
    res.json({success:true,message:"hello from server"});
})

//centrilized error
app.use((req,res,next)=>{
    return next(new HttpError("request route not found",404))
});

app.use((error,req,res,next)=>{
    console.log(error);
    if(res.headersSent)
        return next(error);
    res.status(error.statusCode || 500).json({
        success:false,
        message:error.message || "internal server error "
    })
    
})
const port = process.env.PORT || 5000;

async function serverStart() {
    try {
        await connectDB();
     
            
        app.listen(port,()=>{
            console.log(`server running on port ${port}`);
            
        });
    } catch (error) {
    
        console.log(error.message);
        process.exit(1);
        
    }
}

serverStart();