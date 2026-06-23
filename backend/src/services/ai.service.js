const MISTRAL_API_URL = "https://api.mistral.ai/v1/chat/completions";
const MISTRAL_MODEL = process.env.MISTRAL_MODEL || "mistral-small-latest";

const questionSchema = {
    type: "object",
    properties: {
        question: { type: "string" },
        intention: { type: "string" },
        answer: { type: "string" },
    },
    required: ["question", "intention", "answer"],
};

const interviewReportSchema = {
    type: "object",
    properties: {
        matchscore: {
            type: "number",
            minimum: 0,
            maximum: 100,
        },
        technicalQuestion: {
            type: "array",
            minItems: 4,
            items: questionSchema,
        },
        behaviouralQuestion: {
            type: "array",
            minItems: 3,
            items: questionSchema,
        },
        skillGap: {
            type: "array",
            minItems: 3,
            items: {
                type: "object",
                properties: {
                    skills: { type: "string" },
                    severity: {
                        type: "string",
                        enum: ["low", "medium", "high"],
                    },
                },
                required: ["skills", "severity"],
            },
        },
        preperationPlan: {
            type: "array",
            minItems: 5,
            items: {
                type: "object",
                properties: {
                    day: { type: "number" },
                    focus: { type: "string" },
                    tasks: { type: "string" },
                },
                required: ["day", "focus", "tasks"],
            },
        },
    },
    required: [
        "matchscore",
        "technicalQuestion",
        "behaviouralQuestion",
        "skillGap",
        "preperationPlan",
    ],
};

function normalizeReport(report) {
    return {
        matchscore: Math.min(100, Math.max(0, Number(report.matchscore) || 0)),
        technicalQuestion: Array.isArray(report.technicalQuestion) ? report.technicalQuestion : [],
        behaviouralQuestion: Array.isArray(report.behaviouralQuestion) ? report.behaviouralQuestion : [],
        skillGap: Array.isArray(report.skillGap) ? report.skillGap : [],
        preperationPlan: Array.isArray(report.preperationPlan) ? report.preperationPlan : [],
    };
}


async function generateInterviewReport({ jobDescription, resume, selfDescription, targetRole }) {
    if (!process.env.MISTRAL_API_KEY) {
        throw new Error("MISTRAL_API_KEY is missing");
    }

   const prompt=`Create a complete interview preparation report.

Rules:
- Return valid JSON only.
- Fill every required field.
- Do not return empty arrays.
- Generate at least 4 technical questions, 3 behavioural questions, 3 skill gaps, and a 5 day preparation plan.
- If the resume or self description is missing, infer a beginner-to-intermediate candidate profile from the target role and job description.
- The matchscore must be a number from 0 to 100.
- Use practical, specific answers that help the candidate prepare.

Candidate context:
targetRole: ${targetRole || "not provided"}
resume: ${resume || "not provided"}
selfDescription: ${selfDescription || "not provided"}
jobDescription: ${jobDescription || "not provided"}`

    const response = await fetch(MISTRAL_API_URL, {
        method: "POST",
        headers: {
            Authorization: `Bearer ${process.env.MISTRAL_API_KEY}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            model: MISTRAL_MODEL,
            temperature: 0.2,
            messages: [
                {
                    role: "system",
                    content: "You create interview preparation reports. Always return JSON that matches the requested schema.",
                },
                {
                    role: "user",
                    content: prompt,
                },
            ],
            response_format: {
                type: "json_schema",
                json_schema: {
                    name: "interview_report",
                    schema: interviewReportSchema,
                    strict: true,
                },
            },
        }),
    });

    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Mistral API error: ${response.status} ${errorText}`);
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;

    if (!content) {
        throw new Error("Mistral API returned an empty response");
    }

    const parsed = typeof content === "string" ? JSON.parse(content) : content;

    return normalizeReport(parsed);

}

module.exports=generateInterviewReport




    





