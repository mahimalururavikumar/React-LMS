import { Link } from 'react-router-dom'
import { getTodayIso } from '../data'
import { useLMS } from '../context/LMSContext'
import ProgressBar from '../components/ProgressBar'

export default function Dashboard() {
  const { state, courses, progressOf, isCourseComplete } = useLMS()

  const enrolledCourses = courses.filter((c) => state.enrolled.includes(c.id))
  const lessonsDone = Object.values(state.completed).reduce((n, arr) => n + arr.length, 0)
  const scores = Object.values(state.scores)
  const avgScore = scores.length
    ? Math.round(scores.reduce((s, x) => s + x.best, 0) / scores.length)
    : null
  const certificates = courses.filter((c) => isCourseComplete(c.id))
  const today = getTodayIso()
  const overdueAssignments = state.assignments.filter(
    (a) => !a.completed && a.dueDate && a.dueDate < today,
  ).length
  const pendingAssignments = state.assignments.filter((a) => !a.completed).length

  // "Continue learning": first enrolled, not-yet-finished course
  const next = enrolledCourses.find((c) => progressOf(c.id) < 100)
  const nextLesson = next?.lessons.find(
    (l) => !(state.completed[next.id] || []).includes(l.id),
  )

  const stats = [
    { label: 'Enrolled courses', value: enrolledCourses.length },
    { label: 'Lessons completed', value: lessonsDone },
    { label: 'Pending assignments', value: pendingAssignments },
    { label: 'Average quiz score', value: avgScore === null ? '–' : `${avgScore}%` },
    { label: 'Certificates', value: certificates.length },
  ]

  return (
    <>
      <h1>Welcome back, {state.user.name}</h1>
      <p className="muted lead">Pick up where you left off and keep your learning streak going.</p>

      <section aria-labelledby="stats-h" className="section">
        <h2 id="stats-h" className="sr-only">
          Your statistics
        </h2>
        <dl className="stats">
          {stats.map((s) => (
            <div className="card stat" key={s.label}>
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {next && nextLesson && (
        <section aria-labelledby="continue-h" className="section">
          <h2 id="continue-h">Continue learning</h2>
          <div className="card continue">
            <div>
              <p className="meta">{next.title}</p>
              <p className="continue-title">Next: {nextLesson.title}</p>
              <ProgressBar value={progressOf(next.id)} label={`${next.title} progress`} />
            </div>
            <Link className="btn btn-primary" to={`/courses/${next.id}/lessons/${nextLesson.id}`}>
              Resume lesson
            </Link>
          </div>
        </section>
      )}

      <section aria-labelledby="my-h" className="section">
        <h2 id="my-h">My courses</h2>
        {enrolledCourses.length === 0 ? (
          <div className="card empty">
            <p>You haven&apos;t enrolled in any course yet.</p>
            <Link className="btn btn-primary" to="/courses">
              Browse courses
            </Link>
          </div>
        ) : (
          <ul className="list">
            {enrolledCourses.map((c) => (
              <li key={c.id} className="card list-item">
                <span className="list-emoji" style={{ background: c.color }} aria-hidden="true">
                  {c.emoji}
                </span>
                <div className="grow">
                  <Link to={`/courses/${c.id}`} className="card-link strong">
                    {c.title}
                  </Link>
                  <ProgressBar value={progressOf(c.id)} label={`${c.title} progress`} />
                </div>
                {isCourseComplete(c.id) && <span className="badge">Completed</span>}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="asg-summary-h" className="section">
        <div className="row between">
          <h2 id="asg-summary-h">Assignments</h2>
          <Link className="btn btn-sm" to="/assignments">
            Manage assignments
          </Link>
        </div>
        <div className="card continue">
          <div>
            <p className="continue-title">
              {pendingAssignments} pending{' '}
              {overdueAssignments > 0 && (
                <span className="badge badge-danger">{overdueAssignments} overdue</span>
              )}
            </p>
            <p className="muted">
              Track your coursework deadlines and mark completed tasks on the Assignments page.
            </p>
          </div>
          <Link className="btn btn-primary" to="/assignments">
            View assignments
          </Link>
        </div>
      </section>

      {certificates.length > 0 && (
        <section aria-labelledby="cert-h" className="section">
          <h2 id="cert-h">Your certificates</h2>
          <ul className="list">
            {certificates.map((c) => (
              <li key={c.id} className="card list-item">
                <span aria-hidden="true">🏆</span>
                <span className="grow">{c.title}</span>
                <Link className="btn" to={`/courses/${c.id}/certificate`}>
                  View certificate
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  )
}
