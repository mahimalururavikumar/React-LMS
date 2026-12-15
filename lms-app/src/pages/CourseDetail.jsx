import { Link, useParams } from 'react-router-dom'
import { courses, PASS_MARK } from '../data'
import { useLMS } from '../context/LMSContext'
import ProgressBar from '../components/ProgressBar'
import NotFound from './NotFound'

export default function CourseDetail() {
  const { courseId } = useParams()
  const course = courses.find((c) => c.id === courseId)
  const { state, enroll, unenroll, progressOf, isCourseComplete } = useLMS()

  if (!course) return <NotFound />

  const enrolled = state.enrolled.includes(course.id)
  const done = state.completed[course.id] || []
  const progress = progressOf(course.id)
  const score = state.scores[course.id]
  const allLessonsDone = progress === 100

  return (
    <>
      <nav aria-label="Breadcrumb" className="breadcrumb">
        <Link to="/courses">Courses</Link> <span aria-hidden="true">/</span>{' '}
        <span aria-current="page">{course.title}</span>
      </nav>

      <header className="course-hero card" style={{ borderTopColor: course.color }}>
        <span className="hero-emoji" style={{ background: course.color }} aria-hidden="true">
          {course.emoji}
        </span>
        <div className="grow">
          <div className="tags">
            <span className="tag">{course.category}</span>
            <span className="tag tag-outline">{course.level}</span>
          </div>
          <h1>{course.title}</h1>
          <p className="muted">{course.description}</p>
          <p className="meta">
            By {course.instructor} · {course.lessons.length} lessons · {course.duration}
          </p>
          {enrolled ? (
            <>
              <ProgressBar value={progress} label="Course progress" />
              <button type="button" className="btn btn-danger-outline" onClick={() => unenroll(course.id)}>
                Unenroll
              </button>
            </>
          ) : (
            <button type="button" className="btn btn-primary" onClick={() => enroll(course.id)}>
              Enroll in this course
            </button>
          )}
        </div>
      </header>

      <section className="section" aria-labelledby="lessons-h">
        <h2 id="lessons-h">Lessons</h2>
        <ol className="lesson-list">
          {course.lessons.map((l, i) => {
            const isDone = done.includes(l.id)
            return (
              <li key={l.id} className="card lesson-row">
                <span className={`step ${isDone ? 'step-done' : ''}`} aria-hidden="true">
                  {isDone ? '✓' : i + 1}
                </span>
                <div className="grow">
                  <Link to={`/courses/${course.id}/lessons/${l.id}`} className="card-link strong">
                    {l.title}
                  </Link>
                  <p className="meta">{l.minutes} min</p>
                </div>
                <span className={isDone ? 'badge' : 'badge badge-muted'}>
                  {isDone ? 'Completed' : 'Not started'}
                </span>
              </li>
            )
          })}
        </ol>
      </section>

      <section className="section card quiz-cta" aria-labelledby="quiz-h">
        <div className="grow">
          <h2 id="quiz-h">Final quiz</h2>
          <p className="muted">
            {course.quiz.length} questions · pass mark {PASS_MARK}%
            {score && ` · Best score ${score.best}%${score.passed ? ' (passed)' : ''}`}
          </p>
          {!allLessonsDone && (
            <p className="muted">Complete all lessons to unlock the quiz.</p>
          )}
        </div>
        {allLessonsDone ? (
          <Link className="btn btn-primary" to={`/courses/${course.id}/quiz`}>
            {score ? 'Retake quiz' : 'Start quiz'}
          </Link>
        ) : (
          <button type="button" className="btn" disabled aria-disabled="true">
            Locked
          </button>
        )}
        {isCourseComplete(course.id) && (
          <Link className="btn btn-success" to={`/courses/${course.id}/certificate`}>
            🏆 Get certificate
          </Link>
        )}
      </section>
    </>
  )
}
