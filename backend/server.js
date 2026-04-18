import exp from "express"
import {config} from 'dotenv'
import mongoose from 'mongoose';
import {userRoute} from './APIs/UserApi.js'
import {authorRoute} from './APIs/AuthorApi.js'
import {adminRoute} from './APIs/AdminApi.js'
import cookieParser from "cookie-parser";
import { commonRoute } from "./APIs/CommonAPI.js";
import cors from 'cors';

config();

const app=exp();
// add body parser middleware
app.use(exp.json())
app.use(cookieParser())
app.use(cors({origin:["http://localhost:5173"],credentials:true}))

//mount routes

app.use('/users-api', userRoute)
app.use('/authors-api', authorRoute)
app.use('/admins-api', adminRoute)
app.use('/common-api', commonRoute)

//connect to db and start the server


const connectDB= async ()=>{
    try{
        await mongoose.connect(`${process.env.DB_URL}`);
        console.log(" db connect")
        app.listen(process.env.PORT,()=>{
            console.log(`server is running on port ${process.env.PORT}`)
        })
    }

    catch(err){
        console.log(err ,"db not connected")
    }

}
connectDB();
//handle 404 
//route not found
app.use((req,res,next)=>{
    res.json({message:`${req.url} route not found`})
})

//error handling midddle ware


app.use((err, req, res, next) => {
  // Mongoose validation error
  if (err.name === "ValidationError") {
    return res.status(400).json({
      message: "Validation failed",
      errors: err.errors,
    });
  }
  // Invalid ObjectId
  if (err.name === "CastError") {
    return res.status(400).json({
      message: "Invalid ID format",
    });
  }
  // Duplicate key
  if (err.code === 11000) {
    return res.status(409).json({
      message: "Duplicate field value",
    });
  }
  res.status(500).json({
    message: "Internal Server Error",
  });
});


