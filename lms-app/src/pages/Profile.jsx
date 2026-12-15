import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ROLES, ROLE_PERMISSIONS } from '../data'
import { useLMS } from '../context/LMSContext'
import ProgressBar from '../components/ProgressBar'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_RE = /^[+\d\s()-]{7,20}$/

function validateProfile({ name, email, phone }) {
  const errors = {}
  if (!name.trim()) {
    errors.name = 'Please enter your name.'
  }
  const trimmedEmail = email.trim()
  if (!trimmedEmail) {
    errors.email = 'Please enter an email address.'
  } else if (!EMAIL_RE.test(trimmedEmail)) {
    errors.email = 'Enter an email address like name@example.com.'
  }
  const trimmedPhone = phone.trim()
  if (trimmedPhone && !PHONE_RE.test(trimmedPhone)) {
    errors.phone = 'Enter a valid phone number (7–20 digits/symbols).'
  }
  return errors
}

const PERMISSION_LABELS = {
  'course:view': 'Browse courses and read lessons',
  'course:enroll': 'Enroll in courses & earn certificates',
  'assignment:manage': 'Create, edit & complete assignments',
  'profile:edit': 'Edit personal profile details',
  'course:create': 'Create new courses in Studio',
  'course:delete': 'Delete custom courses in Studio',
  'studio:access': 'Access Instructor/Admin Course Studio',
  'role:manage': 'Manage platform roles & access matrix',
}

export default function Profile() {
  const {
    state,
    courses,
    updateProfile,
    setRole,
    progressOf,
    isCourseComplete,
    hasPermission,
  } = useLMS()
  const { user, role } = state

  const [form, setForm] = useState({
    name: user.name || '',
    headline: user.headline || '',
    email: user.email || '',
    phone: user.phone || '',
    location: user.location || '',
    bio: user.bio || '',
  })
  const [errors, setErrors] = useState({})
  const [saved, setSaved] = useState(false)

  const enrolledCourses = courses.filter((c) => state.enrolled.includes(c.id))
  const completedCoursesCount = courses.filter((c) => isCourseComplete(c.id)).length
  const completedAssignmentsCount = state.assignments.filter((a) => a.completed).length
  const overallProgress = enrolledCourses.length
    ? Math.round(
        enrolledCourses.reduce((sum, c) => sum + progressOf(c.id), 0) / enrolledCourses.length,
      )
    : 0
  const initial = user.name?.trim().charAt(0).toUpperCase() || 'L'
  const currentRoleInfo = ROLES.find((r) => r.id === role) || ROLES[0]
  const currentPermissions = ROLE_PERMISSIONS[role] || []

  const handleChange = (field) => (e) => {
    const value = e.target.value
    setForm((prev) => ({ ...prev, [field]: value }))
    setSaved(false)
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const nextErrors = validateProfile(form)
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setSaved(false)
      return
    }
    updateProfile({
      name: form.name.trim(),
      headline: form.headline.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      location: form.location.trim(),
      bio: form.bio.trim(),
    })
    setErrors({})
    setSaved(true)
  }

  const handleReset = () => {
    setForm({
      name: user.name || '',
      headline: user.headline || '',
      email: user.email || '',
      phone: user.phone || '',
      location: user.location || '',
      bio: user.bio || '',
    })
    setErrors({})
    setSaved(false)
  }

  const isDirty =
    form.name !== (user.name || '') ||
    form.headline !== (user.headline || '') ||
    form.email !== (user.email || '') ||
    form.phone !== (user.phone || '') ||
    form.location !== (user.location || '') ||
    form.bio !== (user.bio || '')

  return (
    <>
      <h1>Your profile</h1>
      <p className="muted lead">
        Manage your personal details, track course progress, and switch roles for access control.
      </p>

      <section className="card section-card profile-summary" aria-label="Profile overview">
        <span className="avatar profile-avatar" aria-hidden="true">
          {initial}
        </span>
        <div className="grow">
          <div className="row">
            <h2 className="profile-name">{user.name || 'Learner'}</h2>
            <span className={`badge ${role === 'admin' ? 'badge-danger' : role === 'instructor' ? 'badge-warn' : ''}`}>
              {currentRoleInfo.label}
            </span>
          </div>
          {user.headline && <p className="strong profile-headline">{user.headline}</p>}
          <p className="muted profile-meta-line">
            <span>{user.email}</span>
            {user.phone && <span> · {user.phone}</span>}
            {user.location && <span> · {user.location}</span>}
          </p>
          <p className={user.bio ? 'profile-bio' : 'muted profile-bio'}>
            {user.bio || 'No bio added yet.'}
          </p>
          <div className="tags">
            <span className="tag">
              {enrolledCourses.length} {enrolledCourses.length === 1 ? 'course' : 'courses'} enrolled
            </span>
            <span className="tag tag-outline">
              {completedCoursesCount} {completedCoursesCount === 1 ? 'certificate' : 'certificates'} earned
            </span>
            <span className="tag tag-outline">
              {completedAssignmentsCount} {completedAssignmentsCount === 1 ? 'assignment' : 'assignments'} done
            </span>
          </div>
        </div>
      </section>

      <section className="card section-card" aria-labelledby="course-progress-h">
        <div className="row between">
          <h2 id="course-progress-h">Course progress</h2>
          {enrolledCourses.length > 0 && (
            <span className="meta">Overall completion: {overallProgress}%</span>
          )}
        </div>

        {enrolledCourses.length === 0 ? (
          <div className="empty">
            <p className="muted">Enroll in a course to track your lesson progress here.</p>
            <Link className="btn btn-primary" to="/courses">
              Browse courses
            </Link>
          </div>
        ) : (
          <>
            <div className="overall-progress">
              <p className="strong">Overall progress across enrolled courses</p>
              <ProgressBar value={overallProgress} label="Overall course progress" />
            </div>
            <ul className="list">
              {enrolledCourses.map((c) => {
                const progress = progressOf(c.id)
                const doneLessons = (state.completed[c.id] || []).length
                return (
                  <li key={c.id} className="card list-item">
                    <span className="list-emoji" style={{ background: c.color }} aria-hidden="true">
                      {c.emoji}
                    </span>
                    <div className="grow">
                      <Link to={`/courses/${c.id}`} className="card-link strong">
                        {c.title}
                      </Link>
                      <p className="meta">
                        {doneLessons} of {c.lessons.length} lessons completed
                      </p>
                      <ProgressBar value={progress} label={`${c.title} progress`} />
                    </div>
                    {isCourseComplete(c.id) ? (
                      <Link className="btn btn-success btn-sm" to={`/courses/${c.id}/certificate`}>
                        Certificate
                      </Link>
                    ) : (
                      <Link className="btn btn-sm" to={`/courses/${c.id}`}>
                        Open
                      </Link>
                    )}
                  </li>
                )
              })}
            </ul>
          </>
        )}
      </section>

      <section className="card section-card" aria-labelledby="edit-profile-h">
        <h2 id="edit-profile-h">Edit profile</h2>
        <form onSubmit={handleSubmit} noValidate>
          <div className="form-grid-2">
            <div className="field">
              <label htmlFor="profile-name">Full name</label>
              <input
                id="profile-name"
                type="text"
                maxLength={50}
                value={form.name}
                onChange={handleChange('name')}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'profile-name-err' : 'profile-name-hint'}
                required
              />
              {errors.name ? (
                <p id="profile-name-err" className="form-error" role="alert">
                  {errors.name}
                </p>
              ) : (
                <span id="profile-name-hint" className="hint">
                  Shown in the header, dashboard, and certificates.
                </span>
              )}
            </div>

            <div className="field">
              <label htmlFor="profile-headline">Headline / Title</label>
              <input
                id="profile-headline"
                type="text"
                maxLength={70}
                placeholder="e.g. Frontend Engineering Student"
                value={form.headline}
                onChange={handleChange('headline')}
              />
            </div>

            <div className="field">
              <label htmlFor="profile-email">Email</label>
              <input
                id="profile-email"
                type="email"
                maxLength={100}
                value={form.email}
                onChange={handleChange('email')}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'profile-email-err' : undefined}
                required
              />
              {errors.email && (
                <p id="profile-email-err" className="form-error" role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="field">
              <label htmlFor="profile-phone">Phone number</label>
              <input
                id="profile-phone"
                type="tel"
                maxLength={20}
                placeholder="+91 98765 43210"
                value={form.phone}
                onChange={handleChange('phone')}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? 'profile-phone-err' : undefined}
              />
              {errors.phone && (
                <p id="profile-phone-err" className="form-error" role="alert">
                  {errors.phone}
                </p>
              )}
            </div>

            <div className="field">
              <label htmlFor="profile-location">Location</label>
              <input
                id="profile-location"
                type="text"
                maxLength={60}
                placeholder="City, Country"
                value={form.location}
                onChange={handleChange('location')}
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="profile-bio">Bio</label>
            <textarea
              id="profile-bio"
              rows={4}
              maxLength={240}
              value={form.bio}
              onChange={handleChange('bio')}
              placeholder="Tell others a bit about your learning goals..."
              aria-describedby="profile-bio-hint"
            />
            <span id="profile-bio-hint" className="hint">
              {form.bio.length}/240 characters
            </span>
          </div>

          {saved && (
            <p className="form-success" role="status" aria-live="polite">
              Profile updated successfully.
            </p>
          )}

          <div className="row">
            <button type="submit" className="btn btn-primary">
              Save changes
            </button>
            <button type="button" className="btn" onClick={handleReset} disabled={!isDirty}>
              Discard changes
            </button>
          </div>
        </form>
      </section>

      <section className="card section-card" aria-labelledby="rbac-h">
        <div className="row between">
          <h2 id="rbac-h">Role &amp; access control (RBAC)</h2>
          {hasPermission('studio:access') && (
            <Link className="btn btn-primary btn-sm" to="/studio">
              Open Course Studio →
            </Link>
          )}
        </div>
        <p className="muted">
          Switch roles to preview role-based access control across navigation, Course Studio, and
          course management actions.
        </p>

        <fieldset className="plain">
          <legend>Active role</legend>
          <div className="radio-row">
            {ROLES.map((r) => (
              <label key={r.id} className="chip">
                <input
                  type="radio"
                  name="rbac-role"
                  value={r.id}
                  checked={role === r.id}
                  onChange={() => setRole(r.id)}
                />
                <span>{r.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <p className="meta">{currentRoleInfo.description}</p>
        <ul className="perm-list" aria-label="Permissions for active role">
          {currentPermissions.map((perm) => (
            <li key={perm} className="tag tag-outline">
              ✓ {PERMISSION_LABELS[perm] || perm}
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
