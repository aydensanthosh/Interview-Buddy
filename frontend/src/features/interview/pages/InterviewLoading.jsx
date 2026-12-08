import { Navigate } from 'react-router'
import { useInterview } from '../hooks/useInterview'
import '../styles/interview-loading.scss'

const InterviewLoading = () => {
  const { generationStatus, report } = useInterview()
  const reportId = report?._id ?? report?.id

  if (generationStatus === 'complete' && reportId) {
    return <Navigate replace to={`/interview-report/${reportId}`} />
  }

  if (generationStatus === 'error' || generationStatus !== 'generating') {
    return <Navigate replace to="/" />
  }

  return (
    <main className="interview-loading-page">
      <section className="interview-loading-card" aria-labelledby="loading-title">
        <div className="loading-orbit" aria-hidden="true">
          <span />
        </div>
        <p className="loading-eyebrow">Interview report</p>
        <h1 id="loading-title">Building your preparation plan</h1>
        <p className="loading-description" role="status" aria-live="polite">
          Gemini is reviewing your resume and job description. This may take a little while.
        </p>
        <div className="loading-progress" aria-hidden="true">
          <span />
        </div>
        <p className="loading-note">Keep this page open while your report is generated.</p>
      </section>
    </main>
  )
}

export default InterviewLoading
