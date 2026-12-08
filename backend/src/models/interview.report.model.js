const mongoose =require('mongoose');
/**
 * Job Description schema:String
 * Resume text:String
 * Self Description text
 * Match_Score:Number
 * Technical Questions:[{
 *                  "question":
 *                  "intent":
 *                 "answer":
 * }]
 * Behavioral Questions:[{
 *                  "question":
 *                  "intent":
 *                 "answer":
 * }]
 *  Skill gaps:[{skil:"",
 *              severity:{
 * type: String,
 * enum: ['low', 'medium', 'high'],
 * required: true
 * }
 * }]
 * Preparation for next round:[{
 *                              Day:Number,
 *                              Focus_Area:String,
                                * tasks:[{
                                *          task:String,
                                *          status:{
                                * type: String,
                                * enum: ['not started', 'in progress', 'completed'],
                                * required: true
                                * }
 * },{}]
 */
const technicalQuestionSchema = new mongoose.Schema({
    question: {type: String, required: [true, 'Question is required']},
    intention: {type: String, required: [true, 'Intention is required']},
    answer: {type: String, required: [true, 'Answer is required']}
},{_id: false});
const behavioralQuestionSchema = new mongoose.Schema({
    question: {type: String, required: [true, 'Question is required']},
    intention: {type: String, required: [true, 'Intention is required']},
    answer: {type: String, required: [true, 'Answer is required']}
},{_id: false});
const skillGapSchema = new mongoose.Schema({
    skill: {type: String, required: [true, 'Skill is required']},
    severity: {type: String, enum: ['low', 'medium', 'high'], required: [true, 'Severity is required']}
},{_id: false});
const preparationSchema = new mongoose.Schema({
    day: {type: Number, required: [true, 'Day is required']},
    focusArea: {type: String, required: [true, 'Focus Area is required']},
    tasks: [{type:String, required:[true, 'Task is required']}]
},{_id: false});
const interviewReportSchema = new mongoose.Schema({
    resumeText: {type: String, required: [true, 'Resume Text is required']},
    jobDescription: {type: String, required: [true, 'Job Description is required']},
    selfDescription: {type: String, required: [true, 'Self Description is required']},
    matchScore: {type: Number, min: [0, 'Match Score cannot be less than 0'], max: [100, 'Match Score cannot be more than 100']},
    technicalQuestions: [technicalQuestionSchema],
    behavioralQuestions: [behavioralQuestionSchema],
    skillGaps: [skillGapSchema],
    preparationPlan: [preparationSchema],
    user:{type:mongoose.Schema.Types.ObjectId,
        ref:'user',
        required:true},
    title: {type: String, required: [true, 'Title is required']},

},{timestamps: true});

const interviewReportModel = mongoose.model('interviewReport', interviewReportSchema);

module.exports = interviewReportModel;