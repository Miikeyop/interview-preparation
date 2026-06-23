import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { generateInterviewReport, getdetails, logout } from '../services/auth.api'

const Home = () => {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [resume, setResume] = useState(null)
  const [selfDescription, setSelfDescription] = useState('')
  const [jobDescription, setJobDescription] = useState('')
  const [targetRole, setTargetRole] = useState('')
  const [report, setReport] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    async function loadUser() {
      try {
        const data = await getdetails()
        setUser(data.user)
      } catch (err) {
        setError(err.message || 'Could not load user details')
      }
    }

    loadUser()
  }, [])

  const submitHandler = async (e) => {
    e.preventDefault()
    setError('')
    setReport(null)

    if (!targetRole.trim() && !jobDescription.trim()) {
      setError('Please add a target role or job description')
      return
    }

    setLoading(true)
    try {
      const data = await generateInterviewReport({
        resume,
        selfDescription,
        jobDescription,
        targetRole,
      })
      setReport(data.interviewreport)
    } catch (err) {
      setError(err.message || 'Could not generate interview report')
    } finally {
      setLoading(false)
    }
  }

  const logoutHandler = async () => {
    try {
      await logout()
    } finally {
      navigate('/login')
    }
  }

  return (
    <main className='min-h-screen bg-[#1D1D1D] text-white px-4 py-6 sm:px-8'>
      <header className='mx-auto mb-6 flex max-w-6xl items-center justify-between gap-4'>
        <div>
          <p className='text-sm text-gray-400'>Signed in as</p>
          <h1 className='text-2xl font-bold'>{user?.username || 'User'}</h1>
        </div>
        <button
          type='button'
          onClick={logoutHandler}
          className='rounded bg-red-600 px-4 py-2 text-sm font-semibold transition hover:bg-red-700'
        >
          Logout
        </button>
      </header>

      <section className='mx-auto grid max-w-6xl gap-6 lg:grid-cols-[380px_1fr]'>
        <form
          onSubmit={submitHandler}
          className='flex flex-col gap-4 rounded-lg bg-[#2A2A2A] p-5 shadow-lg'
        >
          <h2 className='text-xl font-semibold'>Interview Report</h2>

          <label className='flex flex-col gap-2 text-sm font-medium text-gray-200'>
            Target Role
            <input
              type='text'
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
              className='rounded bg-[#3A3A3A] p-3 outline-none focus:ring-2 focus:ring-blue-500'
              placeholder='Frontend Developer, Backend Developer, Data Analyst'
            />
          </label>

          <label className='flex flex-col gap-2 text-sm font-medium text-gray-200'>
            Resume PDF <span className='text-xs font-normal text-gray-400'>Optional</span>
            <input
              type='file'
              accept='application/pdf'
              onChange={(e) => setResume(e.target.files?.[0] || null)}
              className='rounded bg-[#3A3A3A] p-3 text-sm file:mr-3 file:rounded file:border-0 file:bg-blue-600 file:px-3 file:py-2 file:text-white'
            />
          </label>

          <label className='flex flex-col gap-2 text-sm font-medium text-gray-200'>
            About You <span className='text-xs font-normal text-gray-400'>Optional</span>
            <textarea
              value={selfDescription}
              onChange={(e) => setSelfDescription(e.target.value)}
              rows='6'
              className='resize-none rounded bg-[#3A3A3A] p-3 outline-none focus:ring-2 focus:ring-blue-500'
              placeholder='Your skills, experience, strengths, and goals'
            />
          </label>

          <label className='flex flex-col gap-2 text-sm font-medium text-gray-200'>
            Job Description <span className='text-xs font-normal text-gray-400'>Optional if target role is added</span>
            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              rows='8'
              className='resize-none rounded bg-[#3A3A3A] p-3 outline-none focus:ring-2 focus:ring-blue-500'
              placeholder='Paste the job description here'
            />
          </label>

          {error && <p className='rounded bg-red-500/10 p-3 text-sm text-red-300'>{error}</p>}

          <button
            type='submit'
            disabled={loading}
            className='rounded bg-blue-600 p-3 font-semibold transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60'
          >
            {loading ? 'Generating...' : 'Generate Report'}
          </button>
        </form>

        <div className='rounded-lg bg-[#2A2A2A] p-5 shadow-lg'>
          {!report ? (
            <div className='flex min-h-[420px] items-center justify-center rounded border border-dashed border-gray-600 text-center text-gray-400'>
              {loading ? 'Building your report...' : 'Your report will appear here'}
            </div>
          ) : (
            <div className='flex flex-col gap-6'>
              <div>
                <p className='text-sm text-gray-400'>Match Score</p>
                <h2 className='text-4xl font-bold text-green-400'>
                  {typeof report.matchscore === 'number' ? `${report.matchscore}%` : 'Not available'}
                </h2>
              </div>

              <ReportList title='Technical Questions' items={report.technicalQuestion} />
              <ReportList title='Behavioural Questions' items={report.behaviouralQuestion} />

              <section>
                <h3 className='mb-3 text-lg font-semibold'>Skill Gaps</h3>
                <div className='grid gap-3 sm:grid-cols-2'>
                  {(!report.skillGap || report.skillGap.length === 0) && (
                    <p className='rounded bg-[#3A3A3A] p-4 text-sm text-gray-300 sm:col-span-2'>
                      No skill gaps returned for this section.
                    </p>
                  )}
                  {report.skillGap?.map((skill, index) => (
                    <div key={`${skill.skills}-${index}`} className='rounded bg-[#3A3A3A] p-4'>
                      <p className='font-semibold'>{skill.skills}</p>
                      <p className='mt-1 text-sm capitalize text-gray-300'>{skill.severity}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h3 className='mb-3 text-lg font-semibold'>Preparation Plan</h3>
                <div className='flex flex-col gap-3'>
                  {(!report.preperationPlan || report.preperationPlan.length === 0) && (
                    <p className='rounded bg-[#3A3A3A] p-4 text-sm text-gray-300'>
                      No preparation plan returned for this section.
                    </p>
                  )}
                  {report.preperationPlan?.map((plan) => (
                    <div key={plan.day} className='rounded bg-[#3A3A3A] p-4'>
                      <p className='font-semibold'>Day {plan.day}: {plan.focus}</p>
                      <p className='mt-2 text-sm leading-6 text-gray-300'>{plan.tasks}</p>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}

const ReportList = ({ title, items = [] }) => (
  <section>
    <h3 className='mb-3 text-lg font-semibold'>{title}</h3>
    <div className='flex flex-col gap-3'>
      {items.length === 0 && (
        <p className='rounded bg-[#3A3A3A] p-4 text-sm text-gray-300'>No items returned for this section.</p>
      )}
      {items.map((item, index) => (
        <article key={`${item.question}-${index}`} className='rounded bg-[#3A3A3A] p-4'>
          <p className='font-semibold'>{item.question}</p>
          <p className='mt-2 text-sm text-blue-300'>{item.intention}</p>
          <p className='mt-2 text-sm leading-6 text-gray-300'>{item.answer}</p>
        </article>
      ))}
    </div>
  </section>
)

export default Home
