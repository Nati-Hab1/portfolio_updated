import type { ArchiveItem, Project } from './types'

const img = (file: string) => `${import.meta.env.BASE_URL}projects/${file}`
const gh = (repo: string) => `https://github.com/Nati-Hab1/${repo}`

/**
 * Featured work, ordered by how much each project shows.
 * Features are limited to what the repository code and README support.
 */
export const projects: Project[] = [
  {
    slug: 'menesha',
    tint: '#2a4a9a',
    name: 'Menesha',
    kicker: 'Startup–investor platform',
    year: '2026',
    summary: 'A mobile app that gives founders a structured place to pitch and investors a clear way to respond.',
    overview:
      'Menesha (መነሻ, “starting point”) connects startup founders with potential investors. Founders publish their ideas and funding needs; investors browse opportunities, bookmark the ones they like and register interest — each side with its own role and permissions.',
    features: [
      'Role-based accounts — users can switch between startup and investor views',
      'Startup posts with full create, edit and delete flows',
      'Investor interest tracking and bookmarks with personal notes',
      'Dashboards summarising intros, follow-ups and engagement',
      'Integration tests covering auth, startup, investor and role-switching flows',
    ],
    stack: ['Flutter', 'Dart', 'Riverpod', 'go_router', 'Dio', 'sqflite', 'Node.js', 'Express', 'PostgreSQL', 'JWT'],
    context: 'University team project · 5 members',
    role: 'Team leader and developer.',
    repo: gh('Menesha-Startup-Investor-Connection-Platform'),
    tags: ['Mobile', 'Full-stack'],
    cover: { kind: 'image', src: img('menesha-landing.webp'), alt: 'Menesha landing screen on a phone', frame: 'phone' },
    gallery: [
      { kind: 'image', src: img('menesha-landing.webp'), alt: 'Menesha welcome screen', frame: 'phone' },
      { kind: 'image', src: img('menesha-startup.webp'), alt: 'Startup dashboard with intro and follow-up counts', frame: 'phone' },
      { kind: 'image', src: img('menesha-investor.webp'), alt: 'Investor dashboard with latest interests', frame: 'phone' },
      { kind: 'image', src: img('menesha-roles.webp'), alt: 'Navigation drawer with role switching', frame: 'phone' },
    ],
  },
  {
    slug: 'ethio-equb',
    tint: '#1f6a4f',
    name: 'Ethio Equb',
    kicker: 'On-chain savings circles',
    year: '2026',
    summary: 'Ethiopia’s traditional rotating savings circle, rebuilt on Solana escrow with an AI assistant.',
    overview:
      'An Equb (ዕቁብ) is a savings circle: every member pays the same amount each round and one member takes the whole pot, until everyone has collected once. It normally runs on trust in one organizer and paper records. Ethio Equb moves the money into a Solana program vault that nobody — not even the organizer — can withdraw from, and adds an English/Amharic AI assistant that reads members’ verified records.',
    features: [
      'Anchor (Rust) program: escrowed contributions, one payout per round to the scheduled member, refunds for stalled rounds',
      'Server re-verifies every transaction and on-chain account before mirroring it to Postgres',
      'Signed-nonce wallet verification with Phantom and Solflare',
      'Gemini assistant in English and Amharic, limited to read-only tools — it can never move money',
      'Unit, integration, on-chain and Playwright end-to-end tests; deployed on Render against devnet',
    ],
    stack: ['Next.js', 'TypeScript', 'Solana', 'Anchor', 'Rust', 'PostgreSQL', 'Drizzle', 'Clerk', 'Vercel AI SDK', 'Gemini', 'Playwright'],
    context: 'Hackathon project · Solana devnet prototype',
    repo: gh('ethio-equb'),
    live: 'https://ethio-equb-aeqb.onrender.com',
    tags: ['Web3', 'AI', 'Full-stack'],
    cover: { kind: 'image', src: img('ethio-equb.webp'), alt: 'Equb dashboard with active Equbs, upcoming contributions and an AI summary', frame: 'browser' },
    gallery: [
      { kind: 'image', src: img('ethio-equb.webp'), alt: 'Equb dashboard with an AI-written summary', frame: 'browser' },
      { kind: 'image', src: img('ethio-equb-onchain.webp'), alt: 'Solana Equb round with confirmed contributions linked to Explorer', frame: 'browser' },
      { kind: 'image', src: img('ethio-equb-ai.webp'), alt: 'AI assistant answering who has paid this round', frame: 'browser' },
    ],
  },
  {
    slug: 'fur-friends',
    tint: '#4a5a86',
    name: 'Fur Friends',
    kicker: 'Pet adoption platform',
    year: '2026',
    summary: 'A full-stack web platform that connects shelters with people looking to adopt.',
    overview:
      'Fur Friends brings shelters and adopters into one place. Visitors browse animals and shelters, adopters send adoption requests, shelters manage their animals and incoming requests, and admins oversee users, shelters and reports.',
    features: [
      'Account registration and JWT-based authentication',
      'Animal and shelter listings with detail pages',
      'Adoption request workflow between adopters and shelters',
      'Separate dashboards for adopters, shelters and administrators',
      'Image uploads plus hardened API: Helmet, rate limiting and input validation',
    ],
    stack: ['JavaScript', 'HTML', 'CSS', 'Node.js', 'Express', 'MySQL', 'JWT', 'Multer'],
    context: 'Team project',
    role: 'Team leader and developer.',
    repo: gh('fur-friends'),
    tags: ['Web', 'Full-stack'],
    cover: { kind: 'image', src: img('fur-friends.webp'), alt: 'Fur Friends home page: “Find Your Furry Friend”', frame: 'browser' },
  },
  {
    slug: 'minigit',
    tint: '#2f6a7b',
    name: 'MiniGit',
    kicker: 'Version control in C++',
    year: '2025',
    summary: 'A simplified Git, built to understand how real version control works underneath.',
    overview:
      'MiniGit is a command-line version control system written in C++. It tracks file versions, records commits, and supports branching, merging and diffing — all stored on the local file system the way Git does internally.',
    features: [
      'init, add, commit -m, log, branch, checkout, merge and diff commands',
      'Content hashing to store file snapshots as blobs',
      'Commit history modelled as a DAG through parent hashes',
      'Staging area, HEAD pointer and branch map persisted to disk',
    ],
    stack: ['C++17', 'CLI', 'Hashing', 'File system'],
    context: 'Data Structures & Algorithms final project · 5 members',
    role: 'Group leader — split the work, ran reviews and integration, and implemented init and add.',
    repo: gh('DSA-Final-Project-MiniGit'),
    tags: ['Systems', 'C++'],
    cover: { kind: 'illustration', art: 'minigit', alt: 'Illustration of a commit graph with two branches merging' },
  },
  {
    slug: 'verba',
    tint: '#5a6f8a',
    name: 'Verba',
    kicker: 'Amharic ↔ Tigrigna analysis',
    year: '2025',
    summary: 'A Python tool that measures how much two closely related Ethiopian languages overlap.',
    overview:
      'Verba compares Amharic and Tigrigna text at two levels — words and phonemes. It cleans raw corpora, converts Ge’ez script into a phonetic form using SERA, and reports similarity percentages for both levels.',
    features: [
      'Regex-based preprocessing that strips punctuation and noise',
      'SERA-based grapheme-to-phoneme conversion for Ge’ez script',
      'Word and phoneme frequency counting for both languages',
      'Similarity metrics with summaries saved to disk',
    ],
    stack: ['Python', 'Regular expressions', 'SERA G2P', 'CLI'],
    context: 'Individual project',
    repo: gh('Text-Processing-on-Ethiopian-Language-Pairs'),
    tags: ['NLP', 'Python'],
    cover: { kind: 'illustration', art: 'verba', alt: 'Illustration of two overlapping sound waves' },
  },
  {
    slug: 'ethio-fam',
    tint: '#4f6e58',
    name: 'Ethio Fam',
    kicker: 'Freelance · tour guide site',
    year: '2025',
    summary: 'A freelance tourism website for an Ethiopian tour guide, live on Netlify.',
    overview:
      'A multi-page site for Ethio Fam, the tour service of local guide Tekalign Feyisa. It showcases Ethiopia’s destinations, the guide’s story and his services, and points visitors straight to his WhatsApp and social channels.',
    features: [
      'Full-screen hero slider with three destination slides',
      'Destination highlights, a photo gallery with a lightbox and an FAQ',
      'Animated counters for trips guided and years of experience',
      'About page telling the guide’s story',
      'Direct contact through WhatsApp, Facebook, Instagram and TikTok',
    ],
    stack: ['HTML', 'SCSS', 'JavaScript', 'jQuery', 'Bootstrap'],
    context: 'Freelance client project · deployed',
    role: 'Sole designer and developer.',
    repo: gh('ethio-fam'),
    live: 'https://ethiofam.netlify.app/',
    tags: ['Web', 'Freelance'],
    cover: { kind: 'image', src: img('ethio-fam.webp'), alt: 'Ethio Fam hero: “New Experience” over an aerial view of a winding river', frame: 'browser' },
  },
  {
    slug: 'pentagon-ethiopia',
    tint: '#8a7650',
    name: 'Pentagon Ethiopia',
    kicker: 'Freelance · tour agency site',
    year: '2025',
    summary: 'A freelance website for an Addis Ababa tour guide, live on Netlify.',
    overview:
      'A marketing site for Pentagon Ethiopia, a tour service run by a long-time Addis Ababa guide. It introduces the guide, highlights popular destinations with map links, and collects visitor testimonials.',
    features: [
      'Destination cards linking out to Google Maps',
      'About page telling the guide’s story',
      'Testimonials and direct contact links',
      'Responsive layout built on Bootstrap 5',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Bootstrap 5'],
    context: 'Freelance client project · deployed',
    role: 'Sole designer and developer.',
    repo: gh('Pentagon-Ethiopia'),
    live: 'https://pentagonethiopia.netlify.app/',
    tags: ['Web', 'Freelance'],
    cover: { kind: 'image', src: img('pentagon.webp'), alt: 'Pentagon Ethiopia hero: “Your Next Adventure Starts Here”', frame: 'browser' },
  },
]

/** Smaller pieces — practice projects, coursework and experiments. */
export const archive: ArchiveItem[] = [
  { name: 'Solar System', note: 'Interactive solar system — Computer Graphics capstone', stack: 'Python · PyOpenGL', year: '2026', repo: gh('hierarchical-solar-system-simulator') },
  // { name: 'Nova Hotel', note: 'Fictional hotel site — layout & typography practice', stack: 'HTML · CSS', year: '2025', repo: gh('Nova-Hotel'), live: 'https://nati-hab1.github.io/Nova-Hotel/' },
  // { name: 'Move It', note: 'Landing site for a moving company', stack: 'HTML · CSS · Bootstrap', year: '2025', repo: gh('Move-It'), live: 'https://nati-hab1.github.io/Move-It/' },
  { name: 'Maze', note: 'Maze generator & solver with stack-based DFS', stack: 'Python · Pygame', year: '2026', repo: gh('maze') },
  // { name: 'Carts — Dio & Bloc', note: 'CRUD client for a REST API with loading & error states', stack: 'Flutter · Bloc · Dio', year: '2026', repo: gh('api-using-dio-bloc') },
  { name: 'Data Science in Python', note: 'Notebooks on NumPy, pandas and regex', stack: 'Python · Jupyter', year: '2026', repo: gh('introduction-to-data-science-in-python') },
  { name: 'DSA in C++', note: 'Exercises from the Data Structures & Algorithms course', stack: 'C++', year: '2025', repo: gh('Data-Structures-and-Algorithms-') },
]
