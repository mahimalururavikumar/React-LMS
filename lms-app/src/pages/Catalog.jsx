import { useEffect, useMemo, useState } from 'react'
import { categories, fetchCourses, levels } from '../data'
import { useLMS } from '../context/LMSContext'
import CourseCard from '../components/CourseCard'

export default function Catalog() {
  const { state } = useLMS()
  const [all, setAll] = useState([])
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [level, setLevel] = useState('All')
  const [sort, setSort] = useState('title')

  // Simulated API call (see fetchCourses in data.js)
  useEffect(() => {
    let active = true
    fetchCourses().then((data) => {
      if (active) {
        setAll(data)
        setLoading(false)
      }
    })
    return () => {
      active = false
    }
  }, [])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return [...all, ...state.customCourses]
      .filter((c) => category === 'All' || c.category === category)
      .filter((c) => level === 'All' || c.level === level)
      .filter(
        (c) =>
          !q ||
          c.title.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q) ||
          c.instructor.toLowerCase().includes(q),
      )
      .sort((a, b) =>
        sort === 'lessons'
          ? b.lessons.length - a.lessons.length
          : a.title.localeCompare(b.title),
      )
  }, [all, state.customCourses, query, category, level, sort])

  return (
    <>
      <h1>Course catalog</h1>
      <p className="muted lead">Search and filter courses, then enroll with one click.</p>

      <form className="filters card" role="search" aria-label="Filter courses" onSubmit={(e) => e.preventDefault()}>
        <div className="field grow">
          <label htmlFor="q">Search</label>
          <input
            id="q"
            type="search"
            placeholder="Title, topic or instructor"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="cat">Category</label>
          <select id="cat" value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="lvl">Level</label>
          <select id="lvl" value={level} onChange={(e) => setLevel(e.target.value)}>
            {levels.map((l) => (
              <option key={l}>{l}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="sort">Sort by</label>
          <select id="sort" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="title">Title (A–Z)</option>
            <option value="lessons">Most lessons</option>
          </select>
        </div>
      </form>

      {/* Live region announces result count to screen readers */}
      <p className="muted" role="status" aria-live="polite">
        {loading ? 'Loading courses…' : `${results.length} course${results.length === 1 ? '' : 's'} found`}
      </p>

      {loading ? (
        <div className="grid" aria-hidden="true">
          {[1, 2, 3].map((n) => (
            <div key={n} className="card skeleton" />
          ))}
        </div>
      ) : results.length === 0 ? (
        <div className="card empty">
          <p>No courses match your filters.</p>
          <button
            type="button"
            className="btn"
            onClick={() => {
              setQuery('')
              setCategory('All')
              setLevel('All')
            }}
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid">
          {results.map((c) => (
            <CourseCard key={c.id} course={c} />
          ))}
        </div>
      )}
    </>
  )
}
