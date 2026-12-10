import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import { listInterviewReports } from '../services/interview.api'
import '../styles/report-history.scss'

const getReportTitle = (report) => {
  const title = (report.title ?? report.jobDescription)?.replace(/\s+/g, ' ').trim()
  if (!title) return 'Interview report'
  return title.length > 64 ? `${title.slice(0, 61)}...` : title
}

const formatDate = (dateValue) => {
  const date = new Date(dateValue)
  return Number.isNaN(date.getTime())
    ? 'Date unavailable'
    : date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
}

const ReportHistory = ({ currentReportId, compact = false }) => {
  const navigate = useNavigate()
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let isCurrent = true

    const loadReports = async () => {
      try {
        const reportList = await listInterviewReports()
        if (isCurrent) setReports(Array.isArray(reportList) ? reportList : [])
      } catch (requestError) {
        console.error('Failed to load interview history:', requestError)
        if (isCurrent) {
          setError(requestError.response?.data?.message ?? 'Could not load past reports.')
        }
      } finally {
        if (isCurrent) setLoading(false)
      }
    }

    loadReports()
    return () => {
      isCurrent = false
    }
  }, [])

  return (
    <section className={`report-history${compact ? ' is-compact' : ''}`} aria-label="Past interview reports">
      <header className="history-heading">
        <div>
          <p className="history-eyebrow">Your workspace</p>
          <h2>Past reports</h2>
        </div>
        {!compact && <p>Open a report to continue where you left off.</p>}
      </header>

      {loading && <p className="history-message" role="status">Loading your reports...</p>}
      {!loading && error && <p className="history-message history-error" role="alert">{error}</p>}
      {!loading && !error && reports.length === 0 && (
        <p className="history-message">Reports you generate will appear here.</p>
      )}
      {!loading && !error && reports.length > 0 && (
        <div className="history-list">
          {reports.map((report) => {
            const reportId = String(report._id)
            const isCurrent = reportId === String(currentReportId ?? '')

            return (
              <button
                aria-current={isCurrent ? 'page' : undefined}
                className={`history-item${isCurrent ? ' is-current' : ''}`}
                key={reportId}
                onClick={() => navigate(`/interview-report/${reportId}`)}
                type="button"
              >
                <span className="history-item-title">{getReportTitle(report)}</span>
                <span className="history-item-meta">
                  <span>{formatDate(report.createdAt)}</span>
                  {typeof report.matchScore === 'number' && <span>{Math.round(report.matchScore)}% match</span>}
                </span>
              </button>
            )
          })}
        </div>
      )}
    </section>
  )
}

export default ReportHistory
