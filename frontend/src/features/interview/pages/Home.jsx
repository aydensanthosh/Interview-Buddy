import { useNavigate } from 'react-router'
import AccountMenu from '../../auth/components/AccountMenu'
import { useAuth } from '../../auth/hooks/useAuth'
import ReportHistory from '../components/ReportHistory'
import { useInterview } from '../hooks/useInterview'
import '../styles/home.scss'

const Home = () => {
  const navigate = useNavigate()
  const { user } = useAuth()
  const {
    generationError,
    generationStatus,
    startGeneration,
  } = useInterview()
  const isGenerating = generationStatus === 'generating'

  const handleGenerate = (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const ownerId = user?.user_id ?? user?.id ?? user?._id ?? null
    startGeneration(formData, ownerId)
    navigate('/interview-loading')
  }

  return (
    <main className="Home">
        <header className="home-heading">
            <div className="home-heading-copy">
                <p className="eyebrow">Interview preparation</p>
                <h1>Build your interview report</h1>
                <p>Add the role details and your resume to prepare a focused interview report.</p>
            </div>
            <AccountMenu />
        </header>
        <form className="home-form" onSubmit={handleGenerate} aria-busy={isGenerating}>
            <section className="left home-panel">
                <label htmlFor="jobDescription">Job description</label>
                <textarea
                    name="jobDescription"
                    id="jobDescription"
                    placeholder="Paste the job description here..."
                    required
                />
            </section>
            <section className="right home-panel">
                <div className="input-group">
                    <label htmlFor="resume">Upload Resume</label>
                    <input type="file" id="resume" name="resume" accept=".pdf" required />
                </div>
                <div className="input-group">
                    <label htmlFor="selfDescription">Self Description</label>
                    <textarea
                        name="selfDescription"
                        id="selfDescription"
                        placeholder="Describe your experience and strengths..."
                        required
                    />
                </div>
                {generationError && <p className="home-form-error" role="alert">{generationError}</p>}
                <button className="button primary-button generate-btn" disabled={isGenerating} type="submit">
                    {isGenerating ? 'Waiting for Gemini...' : 'Generate Interview Report'}
                </button>
            </section>
        </form>
        <ReportHistory />
    </main>
  )
}

export default Home