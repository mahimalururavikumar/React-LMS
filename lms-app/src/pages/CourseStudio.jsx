import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ROLES, ROLE_PERMISSIONS } from '../data'
import { useLMS } from '../context/LMSContext'

const CATEGORY_OPTIONS = ['Development', 'Accessibility', 'LMS', 'Design']
const LEVEL_OPTIONS = ['Beginner', 'Intermediate']
const EMOJI_OPTIONS = ['📘', '🚀', '🧩', '💡', '🛠️', '🎯']
const COLOR_OPTIONS = ['#2563eb', '#0891b2', '#7c3aed', '#16a34a', '#db2777', '#ca8a04']

export default function CourseStudio() {
  const { state, courses, addCourse, deleteCourse, setRole, hasPermission } = useLMS()

  const [form, setForm] = useState({
    title: '',
    category: 'Development',
    level: 'Beginner',
    instructor: state.user.name || 'Instructor',
    duration: '1h 30m',
    emoji: '📘',
    color: '#2563eb',
    description: '',
  })
  const [error, setError] = useState('')
  const [createdMsg, setCreatedMsg] = useState('')

  const canCreate = hasPermission('course:create')
  const canDelete = hasPermission('course:delete')
  const canManageRoles = hasPermission('role:manage')

  const handleCreate = (e) => {
    e.preventDefault()
    if (!form.title.trim() || !form.description.trim()) {
      setError('Please enter both a course title and description.')
      setCreatedMsg('')
      return
    }
    const slug = form.title
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
    const id = `${slug || 'course'}-${Date.now().toString(36)}`

    addCourse({
      id,
      title: form.title.trim(),
      category: form.category,
      level: form.level,
      instructor: form.instructor.trim() || 'Instructor',
      duration: form.duration.trim() || '1h 00m',
      emoji: form.emoji,
      color: form.color,
      description: form.description.trim(),
      lessons: [
        {
          id: 'l1',
          title: `Introduction to ${form.title.trim()}`,
          minutes: 15,
          content: [form.description.trim()],
        },
      ],
      quiz: [
        {
          q: `Which category does "${form.title.trim()}" belong to?`,
          options: [form.category, 'Hardware', 'Networking', 'Accounting'],
          answer: 0,
        },
      ],
    })

    setForm((prev) => ({ ...prev, title: '', description: '' }))
    setError('')
    setCreatedMsg('Course published to the catalog.')
  }

  return (
    <>
      <div className="row between">
        <div>
          <h1>Course Studio</h1>
          <p className="muted lead">
            Role-restricted workspace for instructors and admins ({state.role} mode).
          </p>
        </div>
        <span className="badge">{state.role.toUpperCase()}</span>
      </div>

      {canCreate && (
        <section className="card section-card" aria-labelledby="create-course-h">
          <h2 id="create-course-h">Create a new course</h2>
          <form onSubmit={handleCreate} noValidate>
            <div className="form-grid-2">
              <div className="field">
                <label htmlFor="course-title">Course title</label>
                <input
                  id="course-title"
                  type="text"
                  maxLength={80}
                  placeholder="e.g. TypeScript for React Developers"
                  value={form.title}
                  onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="course-inst">Instructor</label>
                <input
                  id="course-inst"
                  type="text"
                  maxLength={50}
                  value={form.instructor}
                  onChange={(e) => setForm((p) => ({ ...p, instructor: e.target.value }))}
                />
              </div>

              <div className="field">
                <label htmlFor="course-cat">Category</label>
                <select
                  id="course-cat"
                  value={form.category}
                  onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                >
                  {CATEGORY_OPTIONS.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="course-lvl">Level</label>
                <select
                  id="course-lvl"
                  value={form.level}
                  onChange={(e) => setForm((p) => ({ ...p, level: e.target.value }))}
                >
                  {LEVEL_OPTIONS.map((l) => (
                    <option key={l} value={l}>
                      {l}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="course-dur">Duration</label>
                <input
                  id="course-dur"
                  type="text"
                  maxLength={25}
                  value={form.duration}
                  onChange={(e) => setForm((p) => ({ ...p, duration: e.target.value }))}
                />
              </div>

              <div className="field">
                <label htmlFor="course-emoji">Icon &amp; accent</label>
                <div className="row">
                  <select
                    id="course-emoji"
                    aria-label="Course emoji"
                    value={form.emoji}
                    onChange={(e) => setForm((p) => ({ ...p, emoji: e.target.value }))}
                  >
                    {EMOJI_OPTIONS.map((em) => (
                      <option key={em} value={em}>
                        {em}
                      </option>
                    ))}
                  </select>
                  <select
                    aria-label="Course accent color"
                    value={form.color}
                    onChange={(e) => setForm((p) => ({ ...p, color: e.target.value }))}
                  >
                    {COLOR_OPTIONS.map((col) => (
                      <option key={col} value={col}>
                        {col}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="field">
              <label htmlFor="course-desc">Description</label>
              <textarea
                id="course-desc"
                rows={3}
                maxLength={240}
                placeholder="Summarize what students will learn..."
                value={form.description}
                onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                required
              />
            </div>

            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}
            {createdMsg && (
              <p className="form-success" role="status" aria-live="polite">
                {createdMsg}
              </p>
            )}

            <button type="submit" className="btn btn-primary">
              + Publish course
            </button>
          </form>
        </section>
      )}

      <section className="card section-card" aria-labelledby="custom-courses-h">
        <div className="row between">
          <h2 id="custom-courses-h">Custom courses ({state.customCourses.length})</h2>
          {!canDelete && (
            <span className="meta">Only Admin role can delete custom courses.</span>
          )}
        </div>
        {state.customCourses.length === 0 ? (
          <p className="muted">No custom courses created yet. Publish one above to see it in the catalog.</p>
        ) : (
          <ul className="list">
            {state.customCourses.map((c) => (
              <li key={c.id} className="card list-item">
                <span className="list-emoji" style={{ background: c.color }} aria-hidden="true">
                  {c.emoji}
                </span>
                <div className="grow">
                  <Link to={`/courses/${c.id}`} className="card-link strong">
                    {c.title}
                  </Link>
                  <p className="meta">
                    {c.category} · {c.level} · {c.instructor}
                  </p>
                </div>
                {canDelete && (
                  <button
                    type="button"
                    className="btn btn-danger-outline btn-sm"
                    onClick={() => deleteCourse(c.id)}
                  >
                    Delete
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="card section-card" aria-labelledby="matrix-h">
        <h2 id="matrix-h">Role-based access control matrix</h2>
        <p className="muted">
          Total courses live in catalog: <strong>{courses.length}</strong>.
          {canManageRoles
            ? ' As Admin, you can also switch roles directly below.'
            : ' Switch roles in Profile to test Admin-only capabilities.'}
        </p>

        {canManageRoles && (
          <div className="radio-row role-switch-row" role="group" aria-label="Admin role switcher">
            {ROLES.map((r) => (
              <button
                key={r.id}
                type="button"
                className={state.role === r.id ? 'btn btn-primary btn-sm' : 'btn btn-sm'}
                onClick={() => setRole(r.id)}
              >
                Switch to {r.label}
              </button>
            ))}
          </div>
        )}

        <div className="table-wrap">
          <table className="rbac-table">
            <thead>
              <tr>
                <th>Role</th>
                <th>Catalog &amp; Enroll</th>
                <th>Assignments</th>
                <th>Create Courses</th>
                <th>Delete Courses</th>
                <th>Manage Roles</th>
              </tr>
            </thead>
            <tbody>
              {ROLES.map((r) => {
                const perms = ROLE_PERMISSIONS[r.id] || []
                return (
                  <tr key={r.id} className={state.role === r.id ? 'active-role-row' : ''}>
                    <td>
                      <strong>{r.label}</strong>
                    </td>
                    <td>{perms.includes('course:enroll') ? '✓' : '–'}</td>
                    <td>{perms.includes('assignment:manage') ? '✓' : '–'}</td>
                    <td>{perms.includes('course:create') ? '✓' : '–'}</td>
                    <td>{perms.includes('course:delete') ? '✓' : '–'}</td>
                    <td>{perms.includes('role:manage') ? '✓' : '–'}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </section>
    </>
  )
}
