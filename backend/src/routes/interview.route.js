const express=require("express")

const interviewroute=express.Router()

const authmiddleware=require('../middleware/auth.middleware')

const upload=require('../middleware/file.middleware')

const  reportcontroller  = require("../controller/report.controller")



interviewroute.post("/report",authmiddleware.authmiddleware,upload.single("resume"),reportcontroller.reportcontroller)



module.exports=interviewroute 