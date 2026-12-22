export const skills = [
  ['Languages', 'Python', 'TypeScript', 'JavaScript', 'SQL'],
  ['Frontend engineering', 'React', 'Vite', 'Responsive CSS', 'CSS Grid & Flexbox', 'REST API integration'],
  ['Backend engineering', 'Django', 'FastAPI', 'REST APIs', 'Google OAuth', 'Session authentication'],
  ['AI & machine learning', 'Gemini API', 'Image classification', 'Multimodal content processing'],
  ['Data & storage', 'PostgreSQL', 'MySQL', 'Firestore', 'Google Cloud Storage'],
  ['Cloud & delivery', 'Docker', 'Google Cloud Run', 'Firebase Hosting', 'Render', 'Vercel', 'GitHub Actions', 'GitLab CI/CD'],
  ['Testing & tools', 'Playwright', 'Cypress', 'Unit & integration tests', 'Git', 'Linux'],
  ['UI & design', 'Figma', 'Design tokens', 'Responsive interface design'],
]

export const experience = [
  { date: 'Aug 2026 — Present', type: 'Mentoring', title: 'Computer Science Peer Mentor', org: 'University of Louisiana at Lafayette', detail: 'Mentor students in programming, algorithms, debugging, and development workflows. Help troubleshoot Python, Git, Docker, and Linux environments.' },
  { date: 'Sep 2026', type: 'Client work', title: 'Software Developer', org: 'Register Report, Client Project', detail: 'Built software to streamline end-of-shift register, payment, and lottery reconciliation using React, TypeScript, Django, and PostgreSQL.' },
  { date: 'Spring 2026', type: 'Research', title: 'Undergraduate Researcher', org: 'Data Analysis and Deep Learning Lab · UL Lafayette', detail: 'Explored image classification using language-like representations of image pixels under Dr. Aminul Islam.' },
  { date: 'Two events', type: 'Volunteer', title: 'Science Day Volunteer', org: 'UL Lafayette · Computer Science Department', detail: 'Supported departmental science outreach at two Science Day events.' },
]

export const projects = [
  { title: 'SourceWise', role: 'Individual project', period: 'Fall 2026', detail: 'Turns lecture notes, PDFs, images, and audio into study guides and personalized quizzes.', tags: ['React', 'TypeScript', 'FastAPI', 'Gemini API'], live: 'https://sourcewise-pa3.onrender.com', github: '', image: '/projects/sourcewise-quiz.png', imageAlt: 'SourceWise quiz showing a correct answer and explanation' },
  { title: 'Score Companion', role: 'Tech lead', period: 'Fall 2026', detail: 'Turns sheet music into navigable measures and a private practice library. Built with a four-person team.', tags: ['React', 'Django', 'Firebase', 'Audiveris'], live: 'https://music-companion-513717.web.app', github: 'https://github.com/theankitjoshi12345/music-project', image: '/projects/score-companion.webp', imageAlt: 'Score Companion sheet music viewer with four navigable measures', details: {
    problem: 'Musicians need to locate measures and remember what to revisit without losing their place in a score.',
    solution: 'The app processes uploaded sheet music, supports measure and page navigation, and keeps practice notes in a private library.',
    architecture: 'React and Vite frontend, Django API, Audiveris-based recognition, Firestore metadata, Cloud Storage files, and Cloud Run deployment.',
    contribution: 'As technical lead, I coordinated the release and grader handoff. My work covered deployment, private data access, security, persistence, documentation, repository alignment, and final browser regression checks.',
    verification: 'The team ran backend and frontend suites plus browser checks for upload, practice review, account isolation, and invalid files.',
    gallery: ['/projects/score-companion-marker.webp', '/projects/score-companion-review.webp'],
  } },
  { title: 'Lost Language: Kanji Trials', role: 'Team project', period: 'Fall 2026', detail: 'Makes kanji learning interactive through handwriting recognition and puzzle-based gameplay.', tags: ['React', 'Django', 'ONNX Runtime', 'PostgreSQL'], live: 'https://lost-language.onrender.com', github: '', image: '/projects/lost-language.webp', imageAlt: 'Lost Language Light Chamber puzzle gameplay with mirrors and a target' },
]
