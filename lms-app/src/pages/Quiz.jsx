import { useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { PASS_MARK } from '../data'
import { useLMS } from '../context/LMSContext'
import NotFound from './NotFound'

export default function Quiz() {
  const { courseId } = useParams()
  const { state, courses, saveScore, progressOf } = useLMS()
  const course = courses.find((c) => c.id === courseId)
  const [answers, setAnswers] = useState({})
  const [result, setResult] = useState(null) // { correct, total, percent }
  const [error, setError] = useState('')
  const resultRef = useRef(null)

  if (!course) return <NotFound />

  if (progressOf(course.id) < 100) {
    return (
      <div className="card empty">
        <h1>Quiz locked</h1>
        <p>Complete all lessons in this course first.</p>
        <Link className="btn btn-primary" to={`/courses/${course.id}`}>
          Back to course
        </Link>
      </div>
    )
  }

  const submit = (e) => {
    e.preventDefault()
    const unanswered = course.quiz.filter((_, i) => answers[i] === undefined).length
    if (unanswered > 0) {
      setError(`Please answer all questions. ${unanswered} left.`)
      return
    }
    setError('')
    const correct = course.quiz.filter((q, i) => answers[i] === q.answer).length
    const percent = Math.round((correct / course.quiz.length) * 100)
    setResult({ correct, total: course.quiz.length, percent })
    saveScore(course.id, percent)
    // Move focus to the result so screen readers announce it
    setTimeout(() => resultRef.current?.focus(), 0)
  }

  const retake = () => {
    setAnswers({})
    setResult(null)
    setError('')
    window.scrollTo(0, 0)
  }

  const passed = result && result.percent >= PASS_MARK

  return (
    <>
      <nav aria-label="Breadcrumb" className="breadcrumb">
        <Link to="/courses">Courses</Link> <span aria-hidden="true">/</span>{' '}
        <Link to={`/courses/${course.id}`}>{course.title}</Link> <span aria-hidden="true">/</span>{' '}
        <span aria-current="page">Quiz</span>
      </nav>
      <h1>{course.title}: final quiz</h1>
      <p className="muted lead">
        {course.quiz.length} questions. You need {PASS_MARK}% to pass.
        {state.scores[course.id] && ` Your best score so far: ${state.scores[course.id].best}%.`}
      </p>

      {result && (
        <div
          ref={resultRef}
          tabIndex={-1}
          role="alert"
          className={`card result ${passed ? 'result-pass' : 'result-fail'}`}
        >
          <h2>{passed ? '🎉 You passed!' : 'Not quite there yet'}</h2>
          <p>
            You scored {result.correct} out of {result.total} ({result.percent}%).
          </p>
          <div className="row">
            {passed && (
              <Link className="btn btn-success" to={`/courses/${course.id}/certificate`}>
                🏆 Get certificate
              </Link>
            )}
            <button type="button" className="btn" onClick={retake}>
              Retake quiz
            </button>
            <Link className="btn" to={`/courses/${course.id}`}>
              Back to course
            </Link>
          </div>
        </div>
      )}

      <form onSubmit={submit} noValidate>
        {course.quiz.map((q, i) => (
          <fieldset key={i} className="card question" disabled={!!result}>
            <legend>
              Question {i + 1} of {course.quiz.length}
            </legend>
            <p className="q-text">{q.q}</p>
            {q.options.map((opt, j) => {
              const id = `q${i}-o${j}`
              const showRight = result && j === q.answer
              const showWrong = result && answers[i] === j && j !== q.answer
              return (
                <div key={id} className={`option ${showRight ? 'right' : ''} ${showWrong ? 'wrong' : ''}`}>
                  <input
                    type="radio"
                    id={id}
                    name={`q${i}`}
                    checked={answers[i] === j}
                    onChange={() => setAnswers({ ...answers, [i]: j })}
                  />
                  <label htmlFor={id}>
                    {opt}
                    {showRight && <span className="flag"> ✓ Correct answer</span>}
                    {showWrong && <span className="flag"> ✗ Your answer</span>}
                  </label>
                </div>
              )
            })}
          </fieldset>
        ))}

        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        {!result && (
          <button type="submit" className="btn btn-primary btn-lg">
            Submit answers
          </button>
        )}
      </form>
    </>
  )
}
