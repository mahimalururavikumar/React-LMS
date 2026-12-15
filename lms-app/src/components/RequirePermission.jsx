import { Link } from 'react-router-dom'
import { ROLES } from '../data'
import { useLMS } from '../context/LMSContext'

export default function RequirePermission({ permission, children }) {
  const { state, hasPermission } = useLMS()

  if (hasPermission(permission)) {
    return children
  }

  const currentRole = ROLES.find((r) => r.id === state.role)?.label || state.role

  return (
    <section className="card empty" aria-labelledby="denied-h">
      <p className="badge badge-danger">403 · Access Restricted</p>
      <h1 id="denied-h">Permission required</h1>
      <p className="muted">
        Your current role (<strong>{currentRole}</strong>) does not have access to this page.
        Switch to an Instructor or Admin role in your Profile to open the Course Studio.
      </p>
      <div className="row center-row">
        <Link className="btn btn-primary" to="/profile">
          Switch role in Profile
        </Link>
        <Link className="btn" to="/">
          Back to Dashboard
        </Link>
      </div>
    </section>
  )
}
