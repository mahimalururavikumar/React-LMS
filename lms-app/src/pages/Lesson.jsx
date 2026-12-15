import { Link, useNavigate, useParams } from 'react-router-dom'
import { courses } from '../data'
import { useLMS } from '../context/LMSContext'
import NotFound from './NotFound'

export default function Lesson() {
  const { courseId, lessonId } = useParams()
  const navigate = useNavigate()
  const { state, enroll, toggleLesson } = useLMS()

  const course = courses.find((c) => c.id === courseId)
  const index = course?.lessons.findIndex((l) => l.id === lessonId) ?? -1
  if (!course || index === -1) return <NotFound />

  const lesson = course.lessons[index]
  const prev = course.lessons[index - 1]
  const next = course.lessons[index + 1]
  const enrolled = state.enrolled.includes(course.id)
  const isDone = (state.completed[course.id] || []).includes(lesson.id)

  const completeAndContinue = () => {
    if (!isDone) toggleLesson(course.id, lesson.id)
    navigate(next ? `/courses/${course.id}/lessons/${next.id}` : `/courses/${course.id}`)
  }

  return (
    <>
      <nav aria-label="Breadcrumb" className="breadcrumb">
        <Link to="/courses">Courses</Link> <span aria-hidden="true">/</span>{' '}
        <Link to={`/courses/${course.id}`}>{course.title}</Link> <span aria-hidden="true">/</span>{' '}
        <span aria-current="page">Lesson {index + 1}</span>
      </nav>

      <div className="lesson-layout">
        <aside aria-label="Course lessons" className="card lesson-side">
          <h2 className="side-title">{course.title}</h2>
          <ol className="side-list">
            {course.lessons.map((l, i) => {
              const d = (state.completed[course.id] || []).includes(l.id)
              return (
                <li key={l.id}>
                  <Link
                    to={`/courses/${course.id}/lessons/${l.id}`}
                    aria-current={l.id === lesson.id ? 'page' : undefined}
                    className={l.id === lesson.id ? 'side-link active' : 'side-link'}
                  >
                    <span aria-hidden="true">{d ? '✓' : i + 1}.</span> {l.title}
                    {d && <span className="sr-only"> (completed)</span>}
                  </Link>
                </li>
              )
            })}
          </ol>
        </aside>

        <article className="card lesson-main">
          <p className="meta">
            Lesson {index + 1} of {course.lessons.length} · {lesson.minutes} min read
          </p>
          <h1>{lesson.title}</h1>

          {!enrolled && (
            <div className="notice" role="note">
              You are previewing this lesson.{' '}
              <button type="button" className="link-btn" onClick={() => enroll(course.id)}>
                Enroll to track your progress
              </button>
            </div>
          )}

          {lesson.content.map((p, i) => (
            <p key={i}>{p}</p>
          ))}

          {lesson.code && (
            <figure>
              <figcaption className="meta">Example</figcaption>
              <pre tabIndex={0} aria-label="Code example">
                <code>{lesson.code}</code>
              </pre>
            </figure>
          )}

          <div className="lesson-actions">
            {prev ? (
              <Link className="btn" to={`/courses/${course.id}/lessons/${prev.id}`}>
                ← Previous
              </Link>
            ) : (
              <span />
            )}
            {enrolled && (
              <button
                type="button"
                className={isDone ? 'btn' : 'btn btn-primary'}
                aria-pressed={isDone}
                onClick={() => toggleLesson(course.id, lesson.id)}
              >
                {isDone ? '✓ Completed (undo)' : 'Mark as complete'}
              </button>
            )}
            {enrolled ? (
              <button type="button" className="btn btn-primary" onClick={completeAndContinue}>
                {next ? 'Complete & next →' : 'Complete & finish'}
              </button>
            ) : next ? (
              <Link className="btn" to={`/courses/${course.id}/lessons/${next.id}`}>
                Next →
              </Link>
            ) : (
              <span />
            )}
          </div>

          <p className="sr-only" role="status" aria-live="polite">
            {isDone ? 'Lesson marked as complete' : ''}
          </p>
        </article>
      </div>
    </>
  )
}
