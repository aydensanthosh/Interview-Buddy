const express = require('express');
const authMiddleware = require('../middlewares/auth.middleware');
const interviewRouter = express.Router();
const interviewController = require('../controllers/interview.controller');
const upload = require('../middlewares/file.middleware');

interviewRouter.get('/', authMiddleware.authUser, interviewController.listInterviewReportsController);

interviewRouter.get('/:interviewId', authMiddleware.authUser, interviewController.getInterviewReportController);


/**
 * @route POST /api/interview
 * @description generate a new on the basis of the resume, self description and job description provided by the user
 * @body {resume, selfDescription, JobDescription}
 * @returns {matchScore, technicalQuestions, behavioralQuestions, skillGaps, preparationPlan}
 * @access Private  
 */
interviewRouter.post('/',authMiddleware.authUser, upload.single('resume'), interviewController.generateInterviewReportController)





module.exports = interviewRouter;