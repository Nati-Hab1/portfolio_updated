/**
 * Personal details. Everything here is sourced from the previous portfolio
 * (github.com/Nati-Hab1/portfolio) and GitHub profile.
 */
export const profile = {
  firstName: 'Natnael',
  lastName: 'Habteselassie',
  fullName: 'Natnael Habteselassie',
  initials: 'NH',
  title: 'Software Engineer',
  focus: 'Web, Mobile & AI',
  intro:
    'Fourth-year Software Engineering student in the AI stream at Addis Ababa University. I build web and mobile products end to end, and I’m steering my work toward applied AI.',
  availability: 'Open to internships, full-time roles & collaborations',
  location: 'Addis Ababa, Ethiopia',
  coordinates: '9.03° N, 38.74° E',
  timeZone: 'Africa/Addis_Ababa',
  email: 'natnaelhabteselassiedemissie@gmail.com',

  /**
   * PHOTO PLACEHOLDER — set this to your photo once you have one, e.g.
   *   portrait: `${import.meta.env.BASE_URL}portrait.webp`
   * (put the file in /public). While it is null, the site renders the
   * designed line-raster placeholder in src/components/Portrait.tsx.
   */
  // portrait: `${import.meta.env.BASE_URL}portrait-720.webp` as string | null,
  portrait: null as string | null,
  
  /** Set to a PDF in /public (e.g. `${import.meta.env.BASE_URL}resume.pdf`) to show a résumé link. */
  resume: `${import.meta.env.BASE_URL}resume.pdf` as string | null,

  links: {
    github: 'https://github.com/Nati-Hab1',
    linkedin: 'https://www.linkedin.com/in/natnael-habteselassie-a95aa4406',
    whatsapp: 'https://wa.me/251942098807',
  },
}

export const about = {
  lead:
    'I like taking an idea and turning it into a neat, working program — and understanding what happens underneath while I do it.',
  paragraphs: [
    'I was set on studying medicine until my first year on campus, when I got curious about how things work behind the scenes. That curiosity, and a good grounding in maths, pulled me into Software Engineering — one of the most competitive programmes at AAU.',
    'Since then I’ve built a Git-like version control system in C++, a Flutter app with its own Node.js backend, full-stack web platforms, and a Python tool that measures how much Amharic and Tigrigna overlap. Now in the AI stream, I’m most interested in where solid software engineering meets models and data.',
    'Long term, I want to work with thoughtful teams on software that solves real problems for real people. Away from the keyboard you’ll find me playing table tennis or video games — both since I was a kid.',
  ],
  /** words for the editorial interest cloud */
  interests: [
    { word: 'Problem solving', size: 'xl' },
    { word: 'web', size: 'm' },
    { word: 'Systems', size: 'l' },
    { word: 'mobile', size: 's' },
    { word: 'Language & NLP', size: 'l' },
    { word: 'data', size: 'm' },
    { word: 'Machine learning', size: 'xl' },
    { word: 'interfaces', size: 's' },
    { word: 'Algorithms', size: 'm' },
    { word: 'table tennis', size: 's' },
  ] as const,
}
