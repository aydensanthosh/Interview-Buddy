import { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import AccountMenu from '../../auth/components/AccountMenu'
import { useAuth } from '../../auth/hooks/useAuth'
import ReportHistory from '../components/ReportHistory'
import { useInterview } from '../hooks/useInterview'
import { getInterviewReport } from '../services/interview.api'
import '../styles/interview.scss'

const sections = [
  { id: 'technical', label: 'Technical questions' },
  { id: 'behavioral', label: 'Behavioral questions' },
  { id: 'skillGaps', label: 'Skill gaps' },
  { id: 'roadmap', label: 'Roadmap' },
]

const EmptyState = ({ message }) => (
  <div className="interview-empty-state">
    <p>{message}</p>
  </div>
)

const QuestionList = ({ questions, emptyMessage }) => {
  if (!questions.length) {
    return <EmptyState message={emptyMessage} />
  }

  return (
    <div className="interview-card-list">
      {questions.map((item, index) => (
        <article className="interview-card question-card" key={`${item.question}-${index}`}>
          <p className="card-kicker">Question {String(index + 1).padStart(2, '0')}</p>
          <h3>{item.question}</h3>
          <div className="answer-section">
            <h4>What this assesses</h4>
            <p>{item.intention}</p>
          </div>
          <div className="answer-section">
            <h4>Suggested answer</h4>
            <p>{item.answer}</p>
          </div>
        </article>
      ))}
    </div>
  )
}

const SkillGapList = ({ skillGaps, selectedSkill }) => {
  if (!skillGaps.length) {
    return <EmptyState message="No skill gaps were included in this report." />
  }

  return (
    <div className="interview-card-list skill-gap-list">
      {skillGaps.map((gap, index) => (
        <article
          className={`interview-card skill-gap-card${selectedSkill === index ? ' is-selected' : ''}`}
          key={`${gap.skill}-${index}`}
        >
          <div>
            <p className="card-kicker">Focus area</p>
            <h3>{gap.skill}</h3>
          </div>
          <span className={`severity-badge severity-${gap.severity}`}>{gap.severity}</span>
        </article>
      ))}
    </div>
  )
}

const PreparationRoadmap = ({ plan }) => {
  if (!plan.length) {
    return <EmptyState message="No preparation roadmap was included in this report." />
  }

  return (
    <div className="interview-card-list roadmap-list">
      {plan.map((day) => (
        <article className="interview-card roadmap-card" key={day.day}>
          <div className="roadmap-day">Day {day.day}</div>
          <div className="roadmap-content">
            <p className="card-kicker">Focus area</p>
            <h3>{day.focusArea}</h3>
            <ul>
              {(Array.isArray(day.tasks) ? day.tasks : []).map((task, index) => (
                <li key={`${task}-${index}`}>{task}</li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </div>
  )
}

const Interview = ({ report: suppliedReport }) => {
  const { interviewId } = useParams()
  const { user } = useAuth()
  const { report: contextReport, reportOwnerId, setCurrentReport } = useInterview()
  const [sectionSelection, setSectionSelection] = useState({
    interviewId: null,
    activeSection: 'technical',
    selectedSkill: null,
  })
  const [loadState, setLoadState] = useState({ interviewId: null, report: null, error: '' })
  const isCurrentSelection = sectionSelection.interviewId === interviewId
  const activeSection = isCurrentSelection ? sectionSelection.activeSection : 'technical'
  const selectedSkill = isCurrentSelection ? sectionSelection.selectedSkill : null
  const userId = user?.user_id ?? user?.id ?? user?._id
  const ownedContextReport = String(reportOwnerId) === String(userId) ? contextReport : null
  const candidateReport = suppliedReport?.Interview_report
    ?? suppliedReport
    ?? ownedContextReport
  const candidateId = candidateReport?._id ?? candidateReport?.id
  const navigationReport = candidateReport && String(candidateId) === String(interviewId)
    ? candidateReport
    : null

  useEffect(() => {
    let isCurrent = true

    if (navigationReport) return undefined

    getInterviewReport(interviewId)
      .then((report) => {
        if (!report) throw new Error('The requested report was not returned.')
        if (isCurrent) {
          setCurrentReport(report, userId)
          setLoadState({ interviewId, report, error: '' })
        }
      })
      .catch((error) => {
        console.error('Failed to load interview report:', error)
        if (isCurrent) {
          setLoadState({
            interviewId,
            report: null,
            error: error.response?.data?.message ?? error.message ?? 'Could not load this report.',
          })
        }
      })

    return () => {
      isCurrent = false
    }
  }, [interviewId, navigationReport, setCurrentReport, userId])

  const report = navigationReport
    ?? (loadState.interviewId === interviewId ? loadState.report : null)
    ?? {}
  const isLoading = !navigationReport
    && loadState.interviewId !== interviewId
  const reportError = loadState.interviewId === interviewId ? loadState.error : ''
  const technicalQuestions = Array.isArray(report.technicalQuestions) ? report.technicalQuestions : []
  const behavioralQuestions = Array.isArray(report.behavioralQuestions) ? report.behavioralQuestions : []
  const skillGaps = Array.isArray(report.skillGaps) ? report.skillGaps : []
  const preparationPlan = Array.isArray(report.preparationPlan) ? report.preparationPlan : []
  const matchScore = typeof report.matchScore === 'number'
    ? Math.min(100, Math.max(0, report.matchScore))
    : null
  const currentSection = sections.find((section) => section.id === activeSection)

  const selectSection = (section) => {
    setSectionSelection({ interviewId, activeSection: section, selectedSkill: null })
  }

  const selectSkill = (index) => {
    setSectionSelection({ interviewId, activeSection: 'skillGaps', selectedSkill: index })
  }

  const renderSection = () => {
    if (activeSection === 'technical') {
      return (
        <QuestionList
          questions={technicalQuestions}
          emptyMessage="Technical questions will appear here when an interview report is loaded."
        />
      )
    }

    if (activeSection === 'behavioral') {
      return (
        <QuestionList
          questions={behavioralQuestions}
          emptyMessage="Behavioral questions will appear here when an interview report is loaded."
        />
      )
    }

    if (activeSection === 'skillGaps') {
      return <SkillGapList skillGaps={skillGaps} selectedSkill={selectedSkill} />
    }

    return <PreparationRoadmap plan={preparationPlan} />
  }

  return (
    <main className="interview-page">
      <aside className="interview-sidebar">
        <div className="sidebar-heading">
          <p className="eyebrow">Interview report</p>
          <h1>Preparation</h1>
        </div>
        <AccountMenu compact />
        <nav className="interview-nav" aria-label="Interview report sections">
          {sections.map((section, index) => (
            <button
              aria-current={activeSection === section.id ? 'page' : undefined}
              className={`interview-nav-item${activeSection === section.id ? ' is-active' : ''}`}
              key={section.id}
              onClick={() => selectSection(section.id)}
              type="button"
            >
              <span className="nav-index">{String(index + 1).padStart(2, '0')}</span>
              <span>{section.label}</span>
            </button>
          ))}
        </nav>
        <ReportHistory compact currentReportId={interviewId} />
      </aside>

      <section aria-labelledby="section-title" className="interview-main">
        <header className="report-header">
          <div>
            <p className="eyebrow">Your report</p>
            <h2 id="section-title">{currentSection?.label}</h2>
          </div>
          {matchScore !== null && (
            <div className="match-score" aria-label={`Match score ${matchScore} percent`}>
              <span>Match score</span>
              <strong>{matchScore}%</strong>
              <div className="match-score-track">
                <span style={{ width: `${matchScore}%` }} />
              </div>
            </div>
          )}
        </header>
        {isLoading
          ? <EmptyState message="Loading your interview report..." />
          : reportError
            ? <EmptyState message={`Could not load this report. ${reportError}`} />
            : renderSection()}
      </section>

      <aside className="skill-sidebar">
        <div className="skill-sidebar-heading">
          <p className="eyebrow">Report summary</p>
          <h2>Skill gaps</h2>
          <p>Select a focus area to review it in detail.</p>
        </div>
        {skillGaps.length ? (
          <div className="skill-pills">
            {skillGaps.map((gap, index) => (
              <button
                className={`skill-pill${activeSection === 'skillGaps' && selectedSkill === index ? ' is-selected' : ''}`}
                key={`${gap.skill}-${index}`}
                onClick={() => {
                  selectSkill(index)
                }}
                type="button"
              >
                <span>{gap.skill}</span>
                <span className={`severity-dot severity-${gap.severity}`} aria-label={`${gap.severity} priority`} />
              </button>
            ))}
          </div>
        ) : (
          <EmptyState message="Skill gaps will appear here with your report." />
        )}
      </aside>
    </main>
  )
}

export default Interview