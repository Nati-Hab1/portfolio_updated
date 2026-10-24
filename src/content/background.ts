import type { PathEntry, SkillGroup } from './types'

/** Only technologies that appear in the repositories or the previous portfolio. */
export const skills: SkillGroup[] = [
  { title: 'Languages', note: 'Daily drivers and coursework', items: ['Python', 'C++', 'JavaScript', 'Dart', 'Java', 'SQL'] },
  { title: 'Web', note: 'Interfaces and APIs', items: ['HTML', 'CSS', 'Responsive layout', 'Node.js', 'Express', 'REST APIs', 'JWT auth', 'Bootstrap'] },
  { title: 'Mobile', note: 'Cross-platform apps', items: ['Flutter', 'Riverpod', 'Bloc', 'Dio', 'go_router'] },
  { title: 'Data & AI', note: 'Where I’m heading', items: ['NumPy', 'pandas', 'Jupyter', 'Text processing', 'Phoneme analysis'] },
  { title: 'Databases', note: 'Relational & local', items: ['PostgreSQL', 'MySQL', 'SQLite'] },
  { title: 'Craft', note: 'Graphics & tooling', items: ['PyOpenGL', 'Pygame', 'Git', 'GitHub', 'Figma', 'Canva'] },
]

export const path: PathEntry[] = [
  {
    period: '2023 — Now',
    title: 'BSc Software Engineering',
    place: 'Addis Ababa University · AI stream',
    body:
      'Now in my fourth year. I qualified for Software Engineering with a 3.96 GPA after my first year, and I’ve since specialised in the AI stream.',
    points: [
      'Data Structures & Algorithms, OOP, Databases, Networking, Discrete Maths',
      'Computer Graphics capstone and mobile development projects',
      'Led the teams behind MiniGit, Menesha and Fur Friends',
    ],
  },
  {
    period: 'Before 2023',
    title: 'Primary & High School',
    place: 'Abune Gorgorios School',
    body:
      'Graduated with a gold medal for academic excellence — and the study habits that still carry me through university.',
  },
]

export const figures = [
  { value: '3.96', label: 'GPA that earned my place in Software Engineering' },
  { value: '4th', label: 'Year of the BSc, in the AI stream' },
  { value: '20+', label: 'Public repositories on GitHub' },
]
