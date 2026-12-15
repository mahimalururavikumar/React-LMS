import { createContext, useContext, useEffect, useMemo, useReducer } from 'react'
import { courses, PASS_MARK, profile as defaultProfile } from '../data'

const STORAGE_KEY = 'lms-app-state-v1'

const initialState = {
  user: { ...defaultProfile },
  enrolled: [],
  completed: {}, // { [courseId]: [lessonId, ...] }
  scores: {}, // { [courseId]: { best, last, passed } }
  settings: { theme: 'light', fontSize: 100, reduceMotion: false },
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return initialState
    const saved = JSON.parse(raw)
    return {
      ...initialState,
      ...saved,
      user: { ...initialState.user, ...saved.user },
      settings: { ...initialState.settings, ...saved.settings },
    }
  } catch {
    return initialState
  }
}

function reducer(state, action) {
  switch (action.type) {
    case 'ENROLL':
      if (state.enrolled.includes(action.id)) return state
      return { ...state, enrolled: [...state.enrolled, action.id] }
    case 'UNENROLL':
      return { ...state, enrolled: state.enrolled.filter((id) => id !== action.id) }
    case 'TOGGLE_LESSON': {
      const done = state.completed[action.courseId] || []
      const next = done.includes(action.lessonId)
        ? done.filter((l) => l !== action.lessonId)
        : [...done, action.lessonId]
      return { ...state, completed: { ...state.completed, [action.courseId]: next } }
    }
    case 'SAVE_SCORE': {
      const prev = state.scores[action.courseId]
      const best = Math.max(prev?.best ?? 0, action.percent)
      return {
        ...state,
        scores: {
          ...state.scores,
          [action.courseId]: {
            best,
            last: action.percent,
            passed: best >= PASS_MARK,
          },
        },
      }
    }
    case 'SET_NAME':
      return { ...state, user: { ...state.user, name: action.name } }
    case 'UPDATE_PROFILE':
      return { ...state, user: { ...state.user, ...action.profile } }
    case 'SET_SETTING':
      return { ...state, settings: { ...state.settings, [action.key]: action.value } }
    case 'RESET':
      return { ...initialState, settings: state.settings }
    default:
      return state
  }
}

const LMSContext = createContext(null)

export function LMSProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadState)

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      /* storage unavailable: app still works in memory */
    }
  }, [state])

  // Apply accessibility settings to <html>
  useEffect(() => {
    const root = document.documentElement
    root.dataset.theme = state.settings.theme
    root.style.fontSize = `${state.settings.fontSize}%`
    root.dataset.reduceMotion = String(state.settings.reduceMotion)
  }, [state.settings])

  const value = useMemo(() => {
    const progressOf = (courseId) => {
      const course = courses.find((c) => c.id === courseId)
      if (!course) return 0
      const done = (state.completed[courseId] || []).length
      return Math.round((done / course.lessons.length) * 100)
    }
    const isCourseComplete = (courseId) =>
      progressOf(courseId) === 100 && !!state.scores[courseId]?.passed

    return {
      state,
      dispatch,
      progressOf,
      isCourseComplete,
      enroll: (id) => dispatch({ type: 'ENROLL', id }),
      unenroll: (id) => dispatch({ type: 'UNENROLL', id }),
      toggleLesson: (courseId, lessonId) =>
        dispatch({ type: 'TOGGLE_LESSON', courseId, lessonId }),
      saveScore: (courseId, percent) =>
        dispatch({ type: 'SAVE_SCORE', courseId, percent }),
      updateProfile: (profile) => dispatch({ type: 'UPDATE_PROFILE', profile }),
    }
  }, [state])

  return <LMSContext.Provider value={value}>{children}</LMSContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLMS() {
  const ctx = useContext(LMSContext)
  if (!ctx) throw new Error('useLMS must be used inside <LMSProvider>')
  return ctx
}
