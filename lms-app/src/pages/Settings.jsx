import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLMS } from '../context/LMSContext'

export default function Settings() {
  const { state, dispatch } = useLMS()
  const { settings } = state
  const [confirming, setConfirming] = useState(false)

  const set = (key, value) => dispatch({ type: 'SET_SETTING', key, value })

  return (
    <>
      <h1>Settings and accessibility</h1>
      <p className="muted lead">Personalise the interface. Your choices are saved on this device.</p>

      <section className="card section-card" aria-labelledby="profile-h">
        <h2 id="profile-h">Profile</h2>
        <div className="field">
          <label htmlFor="name">Display name</label>
          <input
            id="name"
            type="text"
            maxLength={30}
            value={state.user.name}
            onChange={(e) => dispatch({ type: 'SET_NAME', name: e.target.value })}
          />
          <span className="hint">
            Shown in the header and on your certificates.{' '}
            <Link to="/profile">Edit full profile (name, bio, email)</Link>.
          </span>
        </div>
      </section>

      <section className="card section-card" aria-labelledby="a11y-h">
        <h2 id="a11y-h">Display</h2>

        <fieldset className="plain">
          <legend>Theme</legend>
          <div className="radio-row">
            {[
              ['light', 'Light'],
              ['dark', 'Dark'],
              ['contrast', 'High contrast'],
            ].map(([value, label]) => (
              <label key={value} className="chip">
                <input
                  type="radio"
                  name="theme"
                  value={value}
                  checked={settings.theme === value}
                  onChange={() => set('theme', value)}
                />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="field">
          <label htmlFor="fs">
            Text size: <strong>{settings.fontSize}%</strong>
          </label>
          <input
            id="fs"
            type="range"
            min="85"
            max="150"
            step="5"
            value={settings.fontSize}
            onChange={(e) => set('fontSize', Number(e.target.value))}
            aria-valuetext={`${settings.fontSize} percent`}
          />
        </div>

        <div className="check">
          <input
            id="rm"
            type="checkbox"
            checked={settings.reduceMotion}
            onChange={(e) => set('reduceMotion', e.target.checked)}
          />
          <label htmlFor="rm">Reduce motion (turn off animations and transitions)</label>
        </div>
      </section>

      <section className="card section-card" aria-labelledby="data-h">
        <h2 id="data-h">Your data</h2>
        <p className="muted">Progress is stored in your browser&apos;s local storage.</p>
        {confirming ? (
          <div role="alertdialog" aria-labelledby="confirm-t" className="row">
            <p id="confirm-t" className="grow">
              Delete all enrollments, progress and scores?
            </p>
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => {
                dispatch({ type: 'RESET' })
                setConfirming(false)
              }}
            >
              Yes, reset
            </button>
            <button type="button" className="btn" onClick={() => setConfirming(false)} autoFocus>
              Cancel
            </button>
          </div>
        ) : (
          <button type="button" className="btn btn-danger-outline" onClick={() => setConfirming(true)}>
            Reset all progress
          </button>
        )}
      </section>
    </>
  )
}
