
const express=require("express")
const dotenv=require("dotenv")
const connectDB=require("./config/db")
const Student = require("./models/Student")
const cors = require("cors");

dotenv.config();
const app=express()

app.use(cors());
app.use(express.json())

connectDB();

app.get("/",(req,res)=>{
    res.send("student crud api is running");
})
app.post("/api/students",async(req,res)=>{
    try {
        
        const student=await Student.create(req.body)
        res.status(201).json({message:"student created successfully",student})
    } catch (error) {
        res.status(500).json({
           message:error.message
        })
        
    }
})
app.get("/api/students",async(req,res)=>{
    try {
        const students =await Student.find();
        res.status(200).json({
        message:"student data retrieved successfully",
        students
    })
    } catch (error) {
        res.status(500).json({message:error.message})
    }
})
app.put("/api/students/:id",async(req,res)=>{
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
        )
        res.status(200).json({message:"student data updated successfully",student})
    } catch (error) {
        res.status(500).json({message:error.message})
    }
})
app.delete("/api/students/:id",async(req,res)=>{
    try {
        const student=await Student.findByIdAndDelete(
            req.params.id,

        )
        if(!student){
            return res.status(404).json({message:"student not found"})
        }
        res.status(200).json({message:"student deleted successfully",student})
    } catch (error) {
        res.status(500).json({message:error.message})
    }
})
app.listen(process.env.PORT,()=>{
    console.log(`server running on port ${process.env.PORT}`);
})


