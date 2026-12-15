import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { courses } from '../data'
import { useLMS } from '../context/LMSContext'
import NotFound from './NotFound'

export default function Certificate() {
  const { courseId } = useParams()
  const course = courses.find((c) => c.id === courseId)
  const { state, isCourseComplete } = useLMS()
  const [date] = useState(() =>
    new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }),
  )

  if (!course) return <NotFound />

  if (!isCourseComplete(course.id)) {
    return (
      <div className="card empty">
        <h1>Certificate not available</h1>
        <p>Finish all lessons and pass the quiz to earn this certificate.</p>
        <Link className="btn btn-primary" to={`/courses/${course.id}`}>
          Back to course
        </Link>
      </div>
    )
  }

  return (
    <>
      <div className="no-print row between">
        <Link to="/" className="btn">
          ← Dashboard
        </Link>
        <button type="button" className="btn btn-primary" onClick={() => window.print()}>
          🖨️ Print / Save as PDF
        </button>
      </div>

      <section className="certificate" aria-label="Certificate of completion">
        <p className="cert-small">LearnHub</p>
        <h1 className="cert-title">Certificate of Completion</h1>
        <p>This certifies that</p>
        <p className="cert-name">{state.user.name}</p>
        <p>has successfully completed the course</p>
        <p className="cert-course">{course.title}</p>
        <p>
          with a quiz score of <strong>{state.scores[course.id].best}%</strong>
        </p>
        <p className="cert-date">Issued on {date}</p>
      </section>
    </>
  )
}
