import { useMemo, useState } from 'react'
import { assignmentCategories, getTodayIso } from '../data'
import { useLMS } from '../context/LMSContext'

function formatDueDate(iso) {
  if (!iso) return 'No due date'
  const [y, m, d] = iso.split('-').map(Number)
  if (!y || !m || !d) return iso
  return new Date(y, m - 1, d).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

function validateAssignment({ name, category, dueDate }) {
  const errors = {}
  if (!name.trim()) {
    errors.name = 'Please enter an assignment name.'
  }
  if (!category) {
    errors.category = 'Please choose a course category.'
  }
  if (!dueDate) {
    errors.dueDate = 'Please select a due date.'
  }
  return errors
}

export default function Assignments() {
  const { state, addAssignment, updateAssignment, toggleAssignment, deleteAssignment } = useLMS()
  const today = getTodayIso()

  const [form, setForm] = useState({
    name: '',
    category: assignmentCategories[0] || 'Development',
    dueDate: today,
  })
  const [formErrors, setFormErrors] = useState({})
  const [statusMessage, setStatusMessage] = useState('')

  const [filter, setFilter] = useState('All')
  const [categoryFilter, setCategoryFilter] = useState('All')

  const [editingId, setEditingId] = useState(null)
  const [editForm, setEditForm] = useState({ name: '', category: '', dueDate: '' })
  const [editErrors, setEditErrors] = useState({})

  const enriched = useMemo(() => {
    return state.assignments.map((a) => {
      const completed = Boolean(a.completed)
      const overdue = !completed && Boolean(a.dueDate) && a.dueDate < today
      const dueToday = !completed && a.dueDate === today
      return { ...a, completed, overdue, dueToday }
    })
  }, [state.assignments, today])

  const counts = useMemo(() => {
    const overdue = enriched.filter((a) => a.overdue).length
    const completed = enriched.filter((a) => a.completed).length
    const pending = enriched.filter((a) => !a.completed).length
    return { total: enriched.length, pending, overdue, completed }
  }, [enriched])

  const visibleAssignments = useMemo(() => {
    return enriched.filter((a) => {
      if (categoryFilter !== 'All' && a.category !== categoryFilter) return false
      if (filter === 'Pending') return !a.completed
      if (filter === 'Overdue') return a.overdue
      if (filter === 'Completed') return a.completed
      return true
    })
  }, [enriched, filter, categoryFilter])

  const handleAdd = (e) => {
    e.preventDefault()
    const errors = validateAssignment(form)
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors)
      setStatusMessage('')
      return
    }
    addAssignment({
      name: form.name.trim(),
      category: form.category,
      dueDate: form.dueDate,
    })
    setForm((prev) => ({ ...prev, name: '' }))
    setFormErrors({})
    setStatusMessage('Assignment added.')
  }

  const startEdit = (assignment) => {
    setEditingId(assignment.id)
    setEditForm({
      name: assignment.name,
      category: assignment.category,
      dueDate: assignment.dueDate,
    })
    setEditErrors({})
    setStatusMessage('')
  }

  const cancelEdit = () => {
    setEditingId(null)
    setEditErrors({})
  }

  const saveEdit = (e, id) => {
    e.preventDefault()
    const errors = validateAssignment(editForm)
    if (Object.keys(errors).length > 0) {
      setEditErrors(errors)
      return
    }
    updateAssignment(id, {
      name: editForm.name.trim(),
      category: editForm.category,
      dueDate: editForm.dueDate,
    })
    setEditingId(null)
    setEditErrors({})
    setStatusMessage('Assignment updated.')
  }

  return (
    <>
      <h1>Assignments</h1>
      <p className="muted lead">
        Add your coursework tasks, track due dates, and mark assignments complete. Past-due tasks are
        automatically marked overdue.
      </p>

      <section aria-label="Assignment summary" className="section">
        <dl className="stats">
          <div className="card stat">
            <dt>Total assignments</dt>
            <dd>{counts.total}</dd>
          </div>
          <div className="card stat">
            <dt>Pending</dt>
            <dd>{counts.pending}</dd>
          </div>
          <div className="card stat">
            <dt>Overdue</dt>
            <dd className={counts.overdue > 0 ? 'stat-danger' : ''}>{counts.overdue}</dd>
          </div>
          <div className="card stat">
            <dt>Completed</dt>
            <dd>{counts.completed}</dd>
          </div>
        </dl>
      </section>

      <section className="card section-card section" aria-labelledby="add-asg-h">
        <h2 id="add-asg-h">Add assignment</h2>
        <form onSubmit={handleAdd} noValidate>
          <div className="form-grid">
            <div className="field grow">
              <label htmlFor="asg-name">Assignment name</label>
              <input
                id="asg-name"
                type="text"
                maxLength={100}
                placeholder="e.g. Build accessible modal dialog"
                value={form.name}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, name: e.target.value }))
                  if (formErrors.name) setFormErrors((prev) => ({ ...prev, name: '' }))
                }}
                aria-invalid={Boolean(formErrors.name)}
                aria-describedby={formErrors.name ? 'asg-name-err' : undefined}
                required
              />
              {formErrors.name && (
                <p id="asg-name-err" className="form-error" role="alert">
                  {formErrors.name}
                </p>
              )}
            </div>

            <div className="field">
              <label htmlFor="asg-category">Course category</label>
              <select
                id="asg-category"
                value={form.category}
                onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
              >
                {assignmentCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="asg-due">Due date</label>
              <input
                id="asg-due"
                type="date"
                value={form.dueDate}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, dueDate: e.target.value }))
                  if (formErrors.dueDate) setFormErrors((prev) => ({ ...prev, dueDate: '' }))
                }}
                aria-invalid={Boolean(formErrors.dueDate)}
                aria-describedby={formErrors.dueDate ? 'asg-due-err' : undefined}
                required
              />
              {formErrors.dueDate && (
                <p id="asg-due-err" className="form-error" role="alert">
                  {formErrors.dueDate}
                </p>
              )}
            </div>
          </div>

          {statusMessage && (
            <p className="form-success" role="status" aria-live="polite">
              {statusMessage}
            </p>
          )}

          <button type="submit" className="btn btn-primary">
            + Add assignment
          </button>
        </form>
      </section>

      <section className="section" aria-labelledby="asg-list-h">
        <div className="row between">
          <h2 id="asg-list-h">Your assignments</h2>
          <div className="row">
            <div className="radio-row" role="group" aria-label="Filter by status">
              {['All', 'Pending', 'Overdue', 'Completed'].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  className={filter === tab ? 'btn btn-primary btn-sm' : 'btn btn-sm'}
                  aria-pressed={filter === tab}
                  onClick={() => setFilter(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>
            <select
              aria-label="Filter by course category"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="All">All categories</option>
              {assignmentCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        {visibleAssignments.length === 0 ? (
          <div className="card empty">
            <p>No assignments match the current filter.</p>
          </div>
        ) : (
          <ul className="list">
            {visibleAssignments.map((a) => {
              const isEditing = editingId === a.id
              return (
                <li
                  key={a.id}
                  className={`card assignment-card ${a.overdue ? 'assignment-overdue' : ''} ${
                    a.completed ? 'assignment-completed' : ''
                  }`}
                >
                  {isEditing ? (
                    <form onSubmit={(e) => saveEdit(e, a.id)} noValidate>
                      <div className="form-grid">
                        <div className="field grow">
                          <label htmlFor={`edit-name-${a.id}`}>Assignment name</label>
                          <input
                            id={`edit-name-${a.id}`}
                            type="text"
                            maxLength={100}
                            value={editForm.name}
                            onChange={(e) => {
                              setEditForm((prev) => ({ ...prev, name: e.target.value }))
                              if (editErrors.name) setEditErrors((prev) => ({ ...prev, name: '' }))
                            }}
                            aria-invalid={Boolean(editErrors.name)}
                            required
                          />
                          {editErrors.name && (
                            <p className="form-error" role="alert">
                              {editErrors.name}
                            </p>
                          )}
                        </div>
                        <div className="field">
                          <label htmlFor={`edit-cat-${a.id}`}>Course category</label>
                          <select
                            id={`edit-cat-${a.id}`}
                            value={editForm.category}
                            onChange={(e) =>
                              setEditForm((prev) => ({ ...prev, category: e.target.value }))
                            }
                          >
                            {assignmentCategories.map((cat) => (
                              <option key={cat} value={cat}>
                                {cat}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="field">
                          <label htmlFor={`edit-due-${a.id}`}>Due date</label>
                          <input
                            id={`edit-due-${a.id}`}
                            type="date"
                            value={editForm.dueDate}
                            onChange={(e) => {
                              setEditForm((prev) => ({ ...prev, dueDate: e.target.value }))
                              if (editErrors.dueDate)
                                setEditErrors((prev) => ({ ...prev, dueDate: '' }))
                            }}
                            aria-invalid={Boolean(editErrors.dueDate)}
                            required
                          />
                          {editErrors.dueDate && (
                            <p className="form-error" role="alert">
                              {editErrors.dueDate}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="row">
                        <button type="submit" className="btn btn-primary btn-sm">
                          Save changes
                        </button>
                        <button type="button" className="btn btn-sm" onClick={cancelEdit}>
                          Cancel
                        </button>
                      </div>
                    </form>
                  ) : (
                    <div className="assignment-row">
                      <div className="grow">
                        <div className="tags">
                          <span className="tag">{a.category}</span>
                          {a.completed ? (
                            <span className="badge">Completed</span>
                          ) : a.overdue ? (
                            <span className="badge badge-danger">Overdue</span>
                          ) : a.dueToday ? (
                            <span className="badge badge-warn">Due today</span>
                          ) : (
                            <span className="badge badge-muted">Pending</span>
                          )}
                        </div>
                        <h3 className={a.completed ? 'assignment-title done' : 'assignment-title'}>
                          {a.name}
                        </h3>
                        <p className="meta">
                          Due: {formatDueDate(a.dueDate)}
                          {a.overdue && ' · Past due date'}
                        </p>
                      </div>

                      <div className="assignment-actions">
                        <button
                          type="button"
                          className={a.completed ? 'btn btn-success btn-sm' : 'btn btn-primary btn-sm'}
                          aria-pressed={a.completed}
                          onClick={() => toggleAssignment(a.id)}
                        >
                          {a.completed ? '✓ Completed (undo)' : 'Mark as completed'}
                        </button>
                        <button
                          type="button"
                          className="btn btn-sm"
                          onClick={() => startEdit(a)}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="btn btn-danger-outline btn-sm"
                          onClick={() => deleteAssignment(a.id)}
                          aria-label={`Delete ${a.name}`}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  )}
                </li>
              )
            })}
          </ul>
        )}
      </section>
    </>
  )
}
