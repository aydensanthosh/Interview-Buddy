const {PDFParse} = require('pdf-parse');
const {generateInterviewReportService} = require('../services/ai.service');
const interviewModel = require('../models/interview.report.model');
const mongoose = require('mongoose');

async function listInterviewReportsController(req, res) {
    const reports = await interviewModel.find({ user: req.user.id })
        .select('-resume -selfDescription -jobDescription -__v -technicalQuestions -behavioralQuestions -skillGaps ')
        .sort({ createdAt: -1 })
        .lean();

    return res.status(200).json({ reports });
}

async function getInterviewReportController(req, res) {
    const { interviewId } = req.params;

    if (!mongoose.isValidObjectId(interviewId)) {
        return res.status(400).json({ message: 'Invalid interview report ID.' });
    }

    const report = await interviewModel.findOne({
        _id: interviewId,
        user: req.user.id,
    }).lean();

    if (!report) {
        return res.status(404).json({ message: 'Interview report not found.' });
    }

    return res.status(200).json({ Interview_report: report });
}

async function extractResumeText(buffer) {
  const parser = new PDFParse({ data: buffer });
  try {
    const result = await parser.getText();
    return result.text;
  } finally {
    await parser.destroy();
  }
}

async function generateInterviewReportController(req, res) {
    const resumeFile = req.file;
    const resume_content = await extractResumeText(resumeFile.buffer);
    const { selfDescription, jobDescription } = req.body;

    const interviewReportbyAI = await generateInterviewReportService({
        resume: resume_content,
        selfDescription,
        jobDescription
    });

    const interviewReport = await interviewModel.create({
        user: req.user.id,
        resumeText: resume_content,
        jobDescription,
        selfDescription,
        ...interviewReportbyAI,
    });

    res.status(201).json({
        message: 'Interview report generated successfully',
        Interview_report: interviewReport
    });
}
module.exports = {
    generateInterviewReportController,
    getInterviewReportController,
    listInterviewReportsController,
};