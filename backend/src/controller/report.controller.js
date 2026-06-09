

const pdfparse=require("pdf-parse")

const interviewreportmodel=require("../models/interviewreport.model")

const generatereport=require("../services/ai.service")

async function reportcontroller(req,res){

    const resumecontent= await (new pdfparse.PDFParse(Uint8Array.from(req.file.buffer))).getText()
    const{selfDescription,jobDescription} =req.body
    

    const report=await  generatereport({
        resume: resumecontent.text,
        selfDescription,
        jobDescription
    })

    const interviewreport=await interviewreportmodel.create({
        user:req.user.id,
        resume:resumecontent.text,
        selfDescription,
        jobDescription,
        ...report
    })

    res.status(201).json({
        message:"interview report created successfully",
        interviewreport
    })
}

module.exports={reportcontroller} 