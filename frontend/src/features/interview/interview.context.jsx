import { useCallback, useMemo, useState } from 'react'
import { InterviewContext } from './interview.context'
import { generateInterviewReport } from './services/interview.api'

export const InterviewProvider = ({ children }) => {
  const [report, setReport] = useState(null)
  const [reportOwnerId, setReportOwnerId] = useState(null)
  const [generationStatus, setGenerationStatus] = useState('idle')
  const [generationError, setGenerationError] = useState('')

  const startGeneration = useCallback(async (formData, ownerId) => {
    setReport(null)
    setReportOwnerId(null)
    setGenerationError('')
    setGenerationStatus('generating')

    try {
      const response = await generateInterviewReport(formData)
      const generatedReport = response?.Interview_report
      const reportId = generatedReport?._id ?? generatedReport?.id

      if (!generatedReport || !reportId) {
        throw new Error('The server response did not include the generated report.')
      }

      setReport(generatedReport)
      setReportOwnerId(ownerId)
      setGenerationStatus('complete')
    } catch (error) {
      console.error('Failed to generate interview report:', error)
      setGenerationError(error?.response?.data?.message ?? error?.message ?? 'Please try again.')
      setGenerationStatus('error')
    }
  }, [])

  const setCurrentReport = useCallback((currentReport, ownerId) => {
    setReport(currentReport)
    setReportOwnerId(ownerId)
  }, [])

  const resetInterviewState = useCallback(() => {
    setReport(null)
    setReportOwnerId(null)
    setGenerationError('')
    setGenerationStatus('idle')
  }, [])

  const value = useMemo(() => ({
    report,
    reportOwnerId,
    generationStatus,
    generationError,
    startGeneration,
    setCurrentReport,
    resetInterviewState,
  }), [
    report,
    reportOwnerId,
    generationStatus,
    generationError,
    startGeneration,
    setCurrentReport,
    resetInterviewState,
  ])

  return (
    <InterviewContext.Provider value={value}>
      {children}
    </InterviewContext.Provider>
  )
}
