require("dotenv").config()
const app=require("./src/app")

const connectDB=require("./src/db/db");
connectDB();

const {resume,selfDescription,jobDescription}=require("./src/services/temp")

const generateInterviewReport = require("./src/services/ai.service");

generateInterviewReport({resume,selfDescription,jobDescription})

app.listen(3000,()=>{
    console.log("server is running in port 3000");
    
})