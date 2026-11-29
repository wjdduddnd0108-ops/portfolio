// English version of profile.js — keep the same structure; only the text differs.

export const profile = {
  name: 'Jeong Youngwoong',
  nameEn: 'Jeong Youngwoong',
  role: 'Full-Stack Developer',
  headline: 'I think through what users need,\nthen carry it from design to implementation.',
  intro:
    'Before building a feature, I ask who will use it and for what purpose. In two team projects in a government-funded training program, I designed ERDs and built Spring Boot servers and React screens. I also built a workout logging app through AI-assisted development (Claude Code, Codex) and released it on the App Store.',
  email: 'wjdduddnd0108@naver.com',
  github: 'https://github.com/wjdduddnd0108-ops',
}

export const strengths = [
  {
    title: 'User-Focused Feature Planning',
    body: 'Found that students and parents could use the data in an admin-focused academy management system, and proposed assignment, exam, and attendance features for them.',
    evidence: 'KHEDU · Planning',
  },
  {
    title: 'Connecting the UI to the Server',
    body: 'Built one feature flow with React and Spring Boot, from tutors creating exams to students taking them, grading, and checking results.',
    evidence: 'KHEDU · Exam System',
  },
  {
    title: 'Proposing and Aligning in a Team',
    body: 'Proposed new features actively while accepting the team’s views, and adjusted the scope to fit project goals and schedule.',
    evidence: 'KHEDU · Scope Adjustment',
  },
]

export const skills = [
  {
    group: 'Back-end',
    items: ['Java 21', 'Spring Boot 3.5', 'Spring Security', 'MyBatis', 'JDBC', 'REST API'],
  },
  {
    group: 'Front-end',
    items: ['JavaScript', 'React 19', 'Vite', 'Jotai', 'Axios', 'React-Bootstrap', 'JSP', 'HTML5 / CSS3', 'jQuery / Ajax'],
  },
  { group: 'Database', items: ['Oracle 11g XE', 'ERD Design · Normalization', 'SQL'] },
  {
    group: 'Infra · Tools',
    items: ['AWS EC2', 'Ubuntu Linux', 'Jenkins', 'Tomcat', 'Git / GitHub', 'STS4', 'VS Code', 'DBeaver'],
  },
  { group: 'Library · API', items: ['FullCalendar', 'Kakao Maps SDK'] },
  {
    group: 'App · AI',
    note: 'Used through AI-assisted development (Claude Code, Codex)',
    items: ['Swift', 'SwiftUI', 'Kotlin', 'Jetpack Compose', 'Firebase', 'Claude Code', 'Codex'],
  },
  { group: 'Additional Learning', note: 'Studied separately after the projects', extra: true, items: ['Spring Data JPA'] },
]

export const certificates = [
  { date: '2026.06', name: 'Advanced Data Analytics Semi-Professional (ADsP)', issuer: 'Korea Data Agency' },
  { date: '2025.03', name: 'Engineer Information Processing (Korean national IT certification)', issuer: 'HRD Korea' },
  { date: '2023.10', name: 'SQL Developer (SQLD)', issuer: 'Korea Data Agency' },
]

export const education = [
  {
    period: '2026.02 – 2026.10',
    name: 'KH Information Educational Institute',
    detail: 'Completed the AWS Cloud-Based DevOps Developer Training Program',
  },
  {
    period: '2019.03 – 2026.03',
    name: 'Namseoul University',
    detail: 'B.Eng. in Geospatial Information Engineering',
  },
]

export const growth = {
  title: 'Understanding the Full Service Flow Through Two Different Architectures',
  columns: ['Aspect', 'KH Works', 'KHEDU'],
  rows: [
    ['UI Rendering', 'JSP server-side rendering', 'React components'],
    ['Data Access', 'JDBC', 'MyBatis'],
    ['UI–Server Connection', 'Server rendering with some async requests', 'REST API-based'],
    ['UI Styling', 'Shared common CSS', 'React-Bootstrap'],
    ['What I Learned', 'Hands-on understanding of the data handling flow', 'Experience with separated roles and data transfer structure'],
  ],
  summary:
    'In KH Works, I handled everything from running SQL to showing data on screen and learned the basic structure of a web service. In KHEDU, I separated the frontend and backend with a REST API and learned to consider data structures and API response formats together.',
}
