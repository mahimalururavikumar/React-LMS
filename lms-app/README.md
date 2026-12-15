# LearnHub: React LMS

A small but complete Learning Management System built with **React 19, Vite and React Router**.
No backend needed: course data lives in `src/data.js` (with a simulated async `fetchCourses()` so loading states are real).

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

## Features

- **Dashboard**: stats, "continue learning" shortcut, my courses with progress, certificates
- **Course catalog**: live search, category / level filters, sorting, loading skeleton, empty state
- **Enrol / unenrol** in courses
- **Lessons**: sidebar navigation, code examples, mark complete, previous / next
- **Final quiz**: unlocked after all lessons, validation, scoring, answer review, retake, 60% pass mark
- **Certificate**: generated after passing, printable / save as PDF
- **Settings**: display name, light / dark / high-contrast theme, text size slider, reduce motion, reset progress
- **Persistence**: all progress saved in `localStorage`

## Accessibility (WCAG 2.1 AA practices)

- Skip link, landmarks (`header`, `nav`, `main`, `aside`, `footer`) and a proper heading hierarchy
- Focus moves to `<main>` on every route change; visible focus ring everywhere
- Fully keyboard operable; 44px minimum touch targets
- Labelled form controls, `fieldset` / `legend` for quiz questions and theme choice
- `role="status"` / `aria-live` for search results and `role="alert"` for quiz result and errors
- `role="progressbar"` with values, `aria-current`, `aria-pressed`, `aria-label`s on icon-like controls
- Never relies on colour alone (quiz answers show text flags as well as colours)
- High-contrast theme, resizable text (85–150%), respects `prefers-reduced-motion`

## Project structure

```
src/
  data.js                 # mock backend: courses, lessons, quizzes
  context/LMSContext.jsx  # global state (useReducer + Context + localStorage)
  components/             # Layout, CourseCard, ProgressBar
  pages/                  # Dashboard, Catalog, CourseDetail, Lesson, Quiz, Certificate, Settings, NotFound
  styles.css              # design tokens + themes
```

## Concepts demonstrated

`useState`, `useEffect`, `useMemo`, `useReducer`, `useRef`, Context API, custom provider and hook,
React Router (nested layout route, dynamic params, `useNavigate`), controlled components,
derived state, conditional rendering, list keys, accessibility.

## Ideas for next steps

Replace `data.js` with a REST API (Express + MongoDB), add authentication, an instructor view to create courses,
and unit tests with Vitest and React Testing Library.
