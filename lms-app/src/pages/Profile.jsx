import { useState } from 'react'
import { courses } from '../data'
import { useLMS } from '../context/LMSContext'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateProfile({ name, email }) {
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
  return errors
}

export default function Profile() {
  const { state, updateProfile, isCourseComplete } = useLMS()
  const { user } = state

  const [form, setForm] = useState({
    name: user.name || '',
    email: user.email || '',
    bio: user.bio || '',
  })
  const [errors, setErrors] = useState({})
  const [saved, setSaved] = useState(false)

  const enrolledCount = state.enrolled.length
  const completedCount = courses.filter((c) => isCourseComplete(c.id)).length
  const initial = user.name?.trim().charAt(0).toUpperCase() || 'L'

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
      email: form.email.trim(),
      bio: form.bio.trim(),
    })
    setErrors({})
    setSaved(true)
  }

  const handleReset = () => {
    setForm({
      name: user.name || '',
      email: user.email || '',
      bio: user.bio || '',
    })
    setErrors({})
    setSaved(false)
  }

  const isDirty =
    form.name !== (user.name || '') ||
    form.email !== (user.email || '') ||
    form.bio !== (user.bio || '')

  return (
    <>
      <h1>Your profile</h1>
      <p className="muted lead">Manage your personal details shown across LearnHub and certificates.</p>

      <section className="card section-card profile-summary" aria-label="Profile overview">
        <span className="avatar profile-avatar" aria-hidden="true">
          {initial}
        </span>
        <div className="grow">
          <h2 className="profile-name">{user.name || 'Learner'}</h2>
          <p className="muted profile-email">{user.email}</p>
          <p className={user.bio ? 'profile-bio' : 'muted profile-bio'}>
            {user.bio || 'No bio added yet.'}
          </p>
          <div className="tags">
            <span className="tag">
              {enrolledCount} {enrolledCount === 1 ? 'course' : 'courses'} enrolled
            </span>
            <span className="tag tag-outline">
              {completedCount} {completedCount === 1 ? 'certificate' : 'certificates'} earned
            </span>
          </div>
        </div>
      </section>

      <section className="card section-card" aria-labelledby="edit-profile-h">
        <h2 id="edit-profile-h">Edit profile</h2>
        <form onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="profile-name">Name</label>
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
                Shown in the header, dashboard, and on your certificates.
              </span>
            )}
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
    </>
  )
}
