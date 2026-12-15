// Mock "backend": all course data lives here. Swap with fetch() calls to a real API later.

export const courses = [
  {
    id: 'web-a11y',
    title: 'Web Accessibility Fundamentals',
    category: 'Accessibility',
    level: 'Beginner',
    instructor: 'Anita Rao',
    duration: '2h 10m',
    emoji: '♿',
    color: '#2563eb',
    description:
      'Learn how to build websites that everyone can use. Covers WCAG principles, semantic HTML, keyboard support, and screen reader basics.',
    lessons: [
      {
        id: 'l1',
        title: 'What is accessibility (a11y)?',
        minutes: 12,
        content: [
          'Accessibility means designing products so people with disabilities can perceive, understand, navigate and interact with them. It also helps people with temporary or situational limits, like a broken arm or bright sunlight.',
          'Over one billion people worldwide live with some form of disability. Accessible design is good design for everyone, and in many countries it is a legal requirement.',
        ],
      },
      {
        id: 'l2',
        title: 'The four WCAG principles (POUR)',
        minutes: 18,
        content: [
          'WCAG, the Web Content Accessibility Guidelines, is organised around four principles: Perceivable, Operable, Understandable and Robust.',
          'Perceivable: users must be able to perceive the content, for example through text alternatives for images. Operable: everything must work with a keyboard. Understandable: content and UI behave predictably. Robust: content works with current and future assistive technology.',
        ],
        code: '<img src="chart.png" alt="Bar chart: sales grew 20% in Q3" />',
      },
      {
        id: 'l3',
        title: 'Semantic HTML and landmarks',
        minutes: 20,
        content: [
          'Use native elements like <button>, <nav>, <main> and <h1>-<h6> instead of generic <div>s. Screen readers use these to announce roles and let users jump between sections.',
          'A page should have one <main>, a clear heading hierarchy, and labelled form fields.',
        ],
        code: '<nav aria-label="Primary">\n  <a href="/">Home</a>\n</nav>\n<main id="content">\n  <h1>Dashboard</h1>\n</main>',
      },
      {
        id: 'l4',
        title: 'Keyboard navigation and focus',
        minutes: 15,
        content: [
          'Every interactive element must be reachable with Tab and usable with Enter or Space. Focus must always be visible, and the tab order should follow the visual order.',
          'Provide a "Skip to main content" link so keyboard users can bypass repeated navigation.',
        ],
        code: '<a class="skip-link" href="#content">Skip to main content</a>',
      },
    ],
    quiz: [
      {
        q: 'What does the "P" in POUR stand for?',
        options: ['Practical', 'Perceivable', 'Powerful', 'Predictable'],
        answer: 1,
      },
      {
        q: 'Which element is best for a clickable action that does not navigate?',
        options: ['<div onclick>', '<span>', '<button>', '<a> without href'],
        answer: 2,
      },
      {
        q: 'What is the purpose of a "skip link"?',
        options: [
          'Skip ads on the page',
          'Let keyboard users bypass repeated navigation',
          'Skip loading images',
          'Jump to the footer for legal text',
        ],
        answer: 1,
      },
      {
        q: 'Good alt text for an informative image should…',
        options: [
          'Say "image of"',
          'Be left empty always',
          'Describe the information the image conveys',
          'Repeat the file name',
        ],
        answer: 2,
      },
    ],
  },
  {
    id: 'react-basics',
    title: 'React.js from Scratch',
    category: 'Development',
    level: 'Beginner',
    instructor: 'Karthik Menon',
    duration: '3h 00m',
    emoji: '⚛️',
    color: '#0891b2',
    description:
      'Components, props, state, effects and routing: everything you need to build modern single-page apps with React.',
    lessons: [
      {
        id: 'l1',
        title: 'Components and JSX',
        minutes: 15,
        content: [
          'A React component is a function that returns JSX, a syntax that looks like HTML but is JavaScript. Components let you split the UI into small reusable pieces.',
        ],
        code: 'function Welcome({ name }) {\n  return <h1>Hello, {name}!</h1>;\n}',
      },
      {
        id: 'l2',
        title: 'Props and state with useState',
        minutes: 22,
        content: [
          'Props are inputs passed from parent to child and are read-only. State is data owned by a component that can change over time; updating it re-renders the component.',
        ],
        code: 'const [count, setCount] = useState(0);\n<button onClick={() => setCount(count + 1)}>\n  Clicked {count} times\n</button>',
      },
      {
        id: 'l3',
        title: 'Side effects with useEffect',
        minutes: 20,
        content: [
          'useEffect runs code after render, which is perfect for data fetching, subscriptions and syncing with browser APIs. The dependency array controls when it re-runs.',
        ],
        code: 'useEffect(() => {\n  document.title = `Count: ${count}`;\n}, [count]);',
      },
      {
        id: 'l4',
        title: 'Routing with React Router',
        minutes: 18,
        content: [
          'React Router maps URLs to components so a single-page app can have multiple "pages" without full reloads. Use <Link> for navigation and useParams to read URL parameters.',
        ],
        code: '<Routes>\n  <Route path="/" element={<Home />} />\n  <Route path="/courses/:id" element={<Course />} />\n</Routes>',
      },
    ],
    quiz: [
      {
        q: 'What does a React component return?',
        options: ['HTML string', 'JSX', 'A CSS file', 'A database row'],
        answer: 1,
      },
      {
        q: 'Which hook adds local state to a function component?',
        options: ['useEffect', 'useRef', 'useState', 'useMemo'],
        answer: 2,
      },
      {
        q: 'When does useEffect(fn, []) run?',
        options: [
          'On every render',
          'Only after the first render',
          'Never',
          'Before the component mounts',
        ],
        answer: 1,
      },
      {
        q: 'Which React Router hook reads URL parameters?',
        options: ['useParams', 'useState', 'useQuery', 'useHref'],
        answer: 0,
      },
    ],
  },
  {
    id: 'brightspace',
    title: 'Course Design in D2L Brightspace',
    category: 'LMS',
    level: 'Beginner',
    instructor: 'Meera Nair',
    duration: '1h 45m',
    emoji: '🎓',
    color: '#7c3aed',
    description:
      'A practical introduction to designing online courses in an LMS: modules, content, quizzes, grades and accessible course materials.',
    lessons: [
      {
        id: 'l1',
        title: 'LMS concepts and course structure',
        minutes: 12,
        content: [
          'A Learning Management System (LMS) delivers, tracks and manages learning. Courses are organised into modules, which contain topics such as pages, files, videos, quizzes and assignments.',
        ],
      },
      {
        id: 'l2',
        title: 'Building modules and topics',
        minutes: 18,
        content: [
          'Start with learning outcomes, then create one module per major theme. Keep a consistent naming pattern and a predictable order: overview, content, activity, assessment.',
        ],
      },
      {
        id: 'l3',
        title: 'Quizzes, grades and feedback',
        minutes: 20,
        content: [
          'Quizzes can be auto-graded and linked to the gradebook. Use question pools and shuffled answers to reduce copying, and add meaningful feedback for correct and incorrect answers.',
        ],
      },
      {
        id: 'l4',
        title: 'Making course content accessible',
        minutes: 16,
        content: [
          'Use real headings in pages, add captions and transcripts to videos, give images alt text, and make sure documents are tagged PDFs or accessible Word files. Run the built-in accessibility checker before publishing.',
        ],
      },
    ],
    quiz: [
      {
        q: 'What does LMS stand for?',
        options: [
          'Learning Management System',
          'Local Media Server',
          'Lesson Material Store',
          'Linked Module Service',
        ],
        answer: 0,
      },
      {
        q: 'What should you define first when designing a course?',
        options: ['Fonts', 'Learning outcomes', 'Quiz passwords', 'Banner colours'],
        answer: 1,
      },
      {
        q: 'Videos in an accessible course should include…',
        options: ['Autoplay', 'Captions and transcripts', 'Flashing effects', 'No audio'],
        answer: 1,
      },
    ],
  },
  {
    id: 'js-essentials',
    title: 'Modern JavaScript Essentials',
    category: 'Development',
    level: 'Intermediate',
    instructor: 'Karthik Menon',
    duration: '2h 30m',
    emoji: '🟨',
    color: '#ca8a04',
    description:
      'ES6+ features you use every day: arrow functions, destructuring, array methods, promises and async/await.',
    lessons: [
      {
        id: 'l1',
        title: 'let, const and arrow functions',
        minutes: 14,
        content: [
          'Prefer const by default and let when reassigning. Arrow functions give a short syntax and keep the surrounding "this".',
        ],
        code: 'const add = (a, b) => a + b;',
      },
      {
        id: 'l2',
        title: 'Destructuring and spread',
        minutes: 16,
        content: [
          'Destructuring unpacks values from arrays and objects. The spread operator copies or merges them without mutating the original.',
        ],
        code: 'const { name, ...rest } = user;\nconst next = { ...user, active: true };',
      },
      {
        id: 'l3',
        title: 'map, filter and reduce',
        minutes: 22,
        content: [
          'These array methods transform data declaratively. map transforms each item, filter keeps matching items, and reduce folds the array into one value.',
        ],
        code: 'const total = prices\n  .filter(p => p > 0)\n  .reduce((sum, p) => sum + p, 0);',
      },
      {
        id: 'l4',
        title: 'Promises and async/await',
        minutes: 25,
        content: [
          'A Promise represents a future value. async/await lets you write asynchronous code that reads like synchronous code. Always handle errors with try/catch.',
        ],
        code: 'async function load() {\n  try {\n    const res = await fetch("/api/courses");\n    return await res.json();\n  } catch (e) {\n    console.error(e);\n  }\n}',
      },
    ],
    quiz: [
      {
        q: 'Which array method returns a new array of matching items?',
        options: ['map', 'filter', 'reduce', 'forEach'],
        answer: 1,
      },
      {
        q: 'What does the spread operator (...) do on an object?',
        options: [
          'Deletes keys',
          'Copies its properties into a new object',
          'Sorts keys',
          'Freezes the object',
        ],
        answer: 1,
      },
      {
        q: 'async functions always return…',
        options: ['undefined', 'A string', 'A Promise', 'A callback'],
        answer: 2,
      },
    ],
  },
  {
    id: 'ux-writing',
    title: 'Inclusive UX and Content Design',
    category: 'Design',
    level: 'Beginner',
    instructor: 'Anita Rao',
    duration: '1h 30m',
    emoji: '🎨',
    color: '#db2777',
    description:
      'Colour contrast, readable typography, clear language and inclusive patterns that make interfaces comfortable for all users.',
    lessons: [
      {
        id: 'l1',
        title: 'Colour and contrast',
        minutes: 15,
        content: [
          'WCAG AA requires a contrast ratio of at least 4.5:1 for normal text and 3:1 for large text. Never rely on colour alone to convey meaning; add icons or text.',
        ],
      },
      {
        id: 'l2',
        title: 'Readable typography',
        minutes: 14,
        content: [
          'Use a base size of at least 16px, line height around 1.5, and let users resize text up to 200% without losing content or function.',
        ],
      },
      {
        id: 'l3',
        title: 'Plain language and error messages',
        minutes: 16,
        content: [
          'Write short sentences and avoid jargon. Good error messages say what went wrong and how to fix it, and are linked to the field with aria-describedby.',
        ],
        code: '<input id="email" aria-describedby="email-err" aria-invalid="true" />\n<p id="email-err">Enter an email like name@example.com</p>',
      },
    ],
    quiz: [
      {
        q: 'Minimum WCAG AA contrast ratio for normal text?',
        options: ['2:1', '3:1', '4.5:1', '7:1'],
        answer: 2,
      },
      {
        q: 'Which is a good error message?',
        options: [
          'Invalid input',
          'Error 422',
          'Enter an email like name@example.com',
          'Something went wrong',
        ],
        answer: 2,
      },
    ],
  },
  {
    id: 'git-basics',
    title: 'Git and GitHub for Teams',
    category: 'Development',
    level: 'Beginner',
    instructor: 'Rohit Sharma',
    duration: '1h 20m',
    emoji: '🌿',
    color: '#16a34a',
    description:
      'Version control workflow used in real teams: commits, branches, pull requests and resolving merge conflicts.',
    lessons: [
      {
        id: 'l1',
        title: 'Commits and history',
        minutes: 12,
        content: [
          'A commit is a snapshot of your project. Write small, focused commits with clear messages so history is easy to read and revert.',
        ],
        code: 'git add .\ngit commit -m "Add course catalog filters"',
      },
      {
        id: 'l2',
        title: 'Branching and pull requests',
        minutes: 16,
        content: [
          'Create a branch per feature, push it, and open a pull request for review. Never commit directly to main in a team project.',
        ],
        code: 'git checkout -b feature/quiz\ngit push -u origin feature/quiz',
      },
      {
        id: 'l3',
        title: 'Resolving merge conflicts',
        minutes: 14,
        content: [
          'Conflicts happen when two branches change the same lines. Open the file, choose the right code between the conflict markers, remove the markers, then commit.',
        ],
      },
    ],
    quiz: [
      {
        q: 'Which command creates and switches to a new branch?',
        options: ['git branch -d x', 'git checkout -b x', 'git merge x', 'git push x'],
        answer: 1,
      },
      {
        q: 'What is a pull request used for?',
        options: [
          'Downloading a repository',
          'Requesting review before merging changes',
          'Deleting a branch',
          'Reverting a commit',
        ],
        answer: 1,
      },
    ],
  },
]

export const categories = ['All', ...new Set(courses.map((c) => c.category))]
export const assignmentCategories = [...new Set(courses.map((c) => c.category)), 'General']
export const levels = ['All', 'Beginner', 'Intermediate']

export const PASS_MARK = 60 // percent

export const profile = {
  name: 'Learner',
  email: 'learner@learnhub.dev',
  phone: '+91 98765 43210',
  location: 'Bengaluru, India',
  headline: 'Frontend Engineering Learner',
  bio: 'Curious lifelong learner exploring web development and accessible design.',
}

export function getTodayIso() {
  const d = new Date()
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

function offsetIsoDate(days) {
  const d = new Date()
  d.setDate(d.getDate() + days)
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export const initialAssignments = [
  {
    id: 'asg-1',
    name: 'Audit landing page contrast & landmarks',
    category: 'Accessibility',
    dueDate: offsetIsoDate(-3),
    completed: false,
  },
  {
    id: 'asg-2',
    name: 'Build reusable React Card component',
    category: 'Development',
    dueDate: offsetIsoDate(4),
    completed: false,
  },
  {
    id: 'asg-3',
    name: 'Create course module outline',
    category: 'LMS',
    dueDate: offsetIsoDate(-1),
    completed: true,
  },
]

export const ROLES = [
  {
    id: 'student',
    label: 'Student',
    description: 'Enroll in courses, complete lessons, take quizzes, and manage assignments.',
  },
  {
    id: 'instructor',
    label: 'Instructor',
    description: 'Includes all student abilities plus creating new courses in the Course Studio.',
  },
  {
    id: 'admin',
    label: 'Admin',
    description: 'Full access including creating/deleting custom courses and managing roles.',
  },
]

export const ROLE_PERMISSIONS = {
  student: ['course:view', 'course:enroll', 'assignment:manage', 'profile:edit'],
  instructor: [
    'course:view',
    'course:enroll',
    'assignment:manage',
    'profile:edit',
    'course:create',
    'studio:access',
  ],
  admin: [
    'course:view',
    'course:enroll',
    'assignment:manage',
    'profile:edit',
    'course:create',
    'course:delete',
    'studio:access',
    'role:manage',
  ],
}

// Simulated async API so the UI handles loading states like a real backend would.
export const fetchCourses = () =>
  new Promise((resolve) => setTimeout(() => resolve(courses), 400))
