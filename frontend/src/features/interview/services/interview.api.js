import api from '../../../services/api'

/**
 * Submits the resume and profile details, then waits for the generated report.
 * @param {FormData} formData Multipart form containing resume, jobDescription, and selfDescription.
 * @returns {Promise<Object>} The API response, including the generated report.
 */
export async function generateInterviewReport(formData) {
  const response = await api.post('/api/interview', formData)
  return response.data
}

/**
 * Fetches the signed-in user's saved interview reports, newest first.
 * @returns {Promise<Array<Object>>} The user's report summaries.
 */
export async function listInterviewReports() {
  const response = await api.get('/api/interview')
  if (!Array.isArray(response.data?.reports)) {
    throw new Error('Unexpected response while loading past reports.')
  }
  return response.data.reports
}

/**
 * Fetches one saved report belonging to the signed-in user.
 * @param {string} interviewId The report's database ID.
 * @returns {Promise<Object>} The requested interview report.
 */
export async function getInterviewReport(interviewId) {
  const response = await api.get(`/api/interview/${interviewId}`)
  if (!response.data?.Interview_report) {
    throw new Error('Interview report could not be loaded.')
  }
  return response.data.Interview_report
}
