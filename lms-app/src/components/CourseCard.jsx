import { Link } from 'react-router-dom'
import { useLMS } from '../context/LMSContext'
import ProgressBar from './ProgressBar'

export default function CourseCard({ course }) {
  const { state, enroll, progressOf } = useLMS()
  const enrolled = state.enrolled.includes(course.id)
  const progress = progressOf(course.id)

  return (
    <article className="card course-card" aria-labelledby={`t-${course.id}`}>
      <div className="course-banner" style={{ background: course.color }} aria-hidden="true">
        <span className="course-emoji">{course.emoji}</span>
      </div>
      <div className="card-body">
        <div className="tags">
          <span className="tag">{course.category}</span>
          <span className="tag tag-outline">{course.level}</span>
        </div>
        <h3 id={`t-${course.id}`}>
          <Link to={`/courses/${course.id}`} className="card-link">
            {course.title}
          </Link>
        </h3>
        <p className="muted clamp">{course.description}</p>
        <p className="meta">
          {course.lessons.length} lessons · {course.duration} · {course.instructor}
        </p>

        {enrolled ? (
          <ProgressBar value={progress} label={`${course.title} progress`} />
        ) : (
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => enroll(course.id)}
            aria-label={`Enroll in ${course.title}`}
          >
            Enroll
          </button>
        )}
      </div>
    </article>
  )
}
