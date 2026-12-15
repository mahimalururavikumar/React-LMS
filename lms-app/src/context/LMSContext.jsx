import { createContext, useContext, useEffect, useMemo, useReducer } from 'react'
import {
  courses as baseCourses,
  initialAssignments,
  PASS_MARK,
  profile as defaultProfile,
  ROLE_PERMISSIONS,
} from '../data'

const STORAGE_KEY = 'lms-app-state-v1'

const initialState = {
  user: { ...defaultProfile },
  role: 'student',
  enrolled: [],
  completed: {}, // { [courseId]: [lessonId, ...] }
  scores: {}, // { [courseId]: { best, last, passed } }
  assignments: initialAssignments,
  customCourses: [],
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
      role: ROLE_PERMISSIONS[saved.role] ? saved.role : initialState.role,
      user: { ...initialState.user, ...saved.user },
      assignments: Array.isArray(saved.assignments) ? saved.assignments : initialState.assignments,
      customCourses: Array.isArray(saved.customCourses)
        ? saved.customCourses
        : initialState.customCourses,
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
    case 'SET_ROLE':
      if (!ROLE_PERMISSIONS[action.role]) return state
      return { ...state, role: action.role }
    case 'ADD_ASSIGNMENT':
      return {
        ...state,
        assignments: [
          {
            id: `asg-${Date.now()}`,
            name: action.assignment.name,
            category: action.assignment.category,
            dueDate: action.assignment.dueDate,
            completed: false,
          },
          ...state.assignments,
        ],
      }
    case 'UPDATE_ASSIGNMENT':
      return {
        ...state,
        assignments: state.assignments.map((a) =>
          a.id === action.id ? { ...a, ...action.updates } : a,
        ),
      }
    case 'TOGGLE_ASSIGNMENT':
      return {
        ...state,
        assignments: state.assignments.map((a) =>
          a.id === action.id ? { ...a, completed: !a.completed } : a,
        ),
      }
    case 'DELETE_ASSIGNMENT':
      return {
        ...state,
        assignments: state.assignments.filter((a) => a.id !== action.id),
      }
    case 'ADD_COURSE':
      return {
        ...state,
        customCourses: [...state.customCourses, action.course],
      }
    case 'DELETE_COURSE':
      return {
        ...state,
        customCourses: state.customCourses.filter((c) => c.id !== action.id),
        enrolled: state.enrolled.filter((id) => id !== action.id),
      }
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
    const allCourses = [...baseCourses, ...state.customCourses]

    const progressOf = (courseId) => {
      const course = allCourses.find((c) => c.id === courseId)
      if (!course || course.lessons.length === 0) return 0
      const done = (state.completed[courseId] || []).length
      return Math.round((done / course.lessons.length) * 100)
    }
    const isCourseComplete = (courseId) =>
      progressOf(courseId) === 100 && !!state.scores[courseId]?.passed

    const hasPermission = (permission) =>
      Boolean(ROLE_PERMISSIONS[state.role]?.includes(permission))

    const hasRole = (...roles) => roles.includes(state.role)

    return {
      state,
      courses: allCourses,
      dispatch,
      progressOf,
      isCourseComplete,
      hasPermission,
      hasRole,
      enroll: (id) => dispatch({ type: 'ENROLL', id }),
      unenroll: (id) => dispatch({ type: 'UNENROLL', id }),
      toggleLesson: (courseId, lessonId) =>
        dispatch({ type: 'TOGGLE_LESSON', courseId, lessonId }),
      saveScore: (courseId, percent) =>
        dispatch({ type: 'SAVE_SCORE', courseId, percent }),
      updateProfile: (profile) => dispatch({ type: 'UPDATE_PROFILE', profile }),
      setRole: (role) => dispatch({ type: 'SET_ROLE', role }),
      addAssignment: (assignment) => dispatch({ type: 'ADD_ASSIGNMENT', assignment }),
      updateAssignment: (id, updates) => dispatch({ type: 'UPDATE_ASSIGNMENT', id, updates }),
      toggleAssignment: (id) => dispatch({ type: 'TOGGLE_ASSIGNMENT', id }),
      deleteAssignment: (id) => dispatch({ type: 'DELETE_ASSIGNMENT', id }),
      addCourse: (course) => dispatch({ type: 'ADD_COURSE', course }),
      deleteCourse: (id) => dispatch({ type: 'DELETE_COURSE', id }),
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
