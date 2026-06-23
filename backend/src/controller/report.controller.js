

const pdfparse=require("pdf-parse")

const interviewreportmodel=require("../models/interviewreport.model")

const generatereport=require("../services/ai.service")

async function reportcontroller(req,res){

    let resumeText = ""

    if (req.file) {
        const resumecontent= await (new pdfparse.PDFParse(Uint8Array.from(req.file.buffer))).getText()
        resumeText = resumecontent.text
    }

    const{selfDescription = "",jobDescription = "",targetRole = ""} =req.body

    if (!resumeText && !selfDescription && !jobDescription && !targetRole) {
        return res.status(400).json({
            message:"provide at least target role, job description, about you, or resume"
        })
    }
    

    const report=await  generatereport({
        resume: resumeText,
        selfDescription,
        jobDescription,
        targetRole
    })

    const interviewreport=await interviewreportmodel.create({
        user:req.user.id,
        resume:resumeText,
        selfDescription,
        jobDescription,
        targetRole,
        ...report
    })

    res.status(201).json({
        message:"interview report created successfully",
        interviewreport
    })
}

module.exports={reportcontroller} 
