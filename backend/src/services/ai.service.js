const {GoogleGenAI} = require('@google/genai')
const data = require('../services/temp')
const {z} = require('zod');

const ai= new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY,
}) 
//Creating the Structure of the Interview Report we want to generated from the AI Model, via Zod Schema Validation,
const interviewReportSchema = z.object({
    matchScore: z.number().describe('The match score between the candidate and the job description.'),
    technicalQuestions: z.array(z.object({
        question: z.string().describe('The technical questions which can be asked during the interview.'),
        intention: z.string().describe('The intention behind the technical question.'),
        answer: z.string().describe('The answer which is expected. How to Answer, what to say, what not to say, and the appropriate approach.')
    })),
    behavioralQuestions: z.array(z.object({
        question: z.string().describe('The behavioral questions which can be asked during the interview.'),
        intention: z.string().describe('The intention behind the behavioral question.'),
        answer: z.string().describe('The answer which is expected, How to Answer, what to say, what not to say, and the appropriate approach.')
    })),
    skillGaps: z.array(z.object({
        skill: z.string().describe('The skill that needs improvement.'),
        severity: z.enum(['low', 'medium', 'high']).describe('The severity of the skill gap.')
    })),
    preparationPlan: z.array(z.object({
        day: z.number().describe('The day number of the preparation plan.'),
        focusArea: z.string().describe('The main focus area for that day, and how it will contribute to the final goal.'),
        tasks: z.array(z.string().describe('The tasks to be completed for that day.')),
    })),
    title: z.string().describe('The title of the job for which the interview report is generated.'),
});

async function generateInterviewReportService({resume, selfDescription, jobDescription}){
    const prompt = `You have to give a detailed interview report for the candidate based on the following information:
    Resume: ${resume}
    Self-Description: ${selfDescription}
    Job Description: ${jobDescription}`
    const schema = z.toJSONSchema(interviewReportSchema); // lowercase 'to', uppercase 'JSON'
    delete schema.$schema;
    const response = await ai.models.generateContent({
        model:"gemini-3.5-flash",
        contents: prompt,
        config: {
            responseMimeType: 'application/json',
            responseSchema: schema,
            
        }
    });
    return JSON.parse(response.text);
}
async function invokeGeminiAI(){
    const response = await ai.models.generateContent({
        model:"gemini-3.5-flash-lite",
        contents: 'Hello Gemini, Explain API integration in simple terms.',
    });
    console.log('Gemini AI Response:', response.text);
}


module.exports = {
    generateInterviewReportService,
}