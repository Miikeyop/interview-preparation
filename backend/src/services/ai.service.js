const {GoogleGenAI} =require("@google/genai")


const {z}=require('zod')
 
const { zodToJsonSchema } =require("zod-to-json-schema");

const ai = new GoogleGenAI({
    apiKey:process.env.GEMINI_API_KEY
});

const interviewreportschema=z.object({
    matchscore:z.number().describe("a score from 0 to 100 on how well candidate perform"),
    technicalQuestion:z.array(z.object({
        question:z.string().describe("the technical question can be asked in the interview"),
        intention:z.string().describe("interview intention behing question"),
        answer:z.string().describe("how to answer that question ,what aproach should we take")
    })),
    behaviouralQuestion:z.array(z.object({
        question:z.string().describe("the technical question can be asked in the interview"),
        intention:z.string().describe("interview intention behing question"),
        answer:z.string().describe("how to answer that question ,what aproach should we take")
    })),
    skillGap:z.array(z.object({
        skills:z.string().describe("the skill which candidate is lacking"),
        severity:z.enum(["low","medium","high"]).describe("the saverity of skill gap")
    })),
    preperationPlan:z.array(z.object({
        day:z.number().describe("days like day1 and day2 "),
        focus:z.string().describe("the topic in which candidate have to focus more"),
        tasks:z.string().describe("tasks to perform that improver understanding")
    }))
})


async function generateInterviewReport({ jobDescription, resume, selfDescription }) {

   const prompt=`generate interview report details for the following candidate:
           resume: ${resume}
           selfDescription: ${selfDescription}
           jobDescription: ${jobDescription}

   `

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseJsonSchema: zodToJsonSchema(interviewreportschema),
      },
    });

    return JSON.parse(response.text);

}

module.exports=generateInterviewReport




    





