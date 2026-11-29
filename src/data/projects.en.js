// English version of projects.js — keep ids, image paths, links, and numbers identical; only the text differs.
// Korean text inside images stays as is.

const khedu = (file) => `/images/khedu/${file}`
const khworks = (file) => `/images/khworks/${file}`
const ounlog = (file) => `/images/ounlog/${file}`

export const projects = [
  {
    id: 'khedu',
    label: 'Team Project',
    name: 'KHEDU',
    subtitle: 'Academy Management System',
    period: '2026.08.20 – 2026.09.21',
    team: '5 members',
    cover: khedu('dash-admin-1.webp'),
    summary:
      'An academy management system for directors, front desk staff, and tutors, extended with student and parent features that provide lecture, attendance, assignment, and exam information by role.',
    myRole: 'Co-designed the ERD with the team; exams, assignments, academy and tutor info, dashboards',
    stack: [
      'Java 21', 'Spring Boot 3.5', 'Spring Security', 'MyBatis', 'Oracle',
      'React', 'Vite', 'Jotai', 'Axios', 'React-Bootstrap', 'FullCalendar', 'Kakao Maps SDK',
      'AWS EC2', 'Jenkins', 'Tomcat',
    ],
    roles: [
      {
        group: 'Designed and Built',
        items: [
          'Exams (creation, taking, grading, results, analysis)',
          'Assignments (creation, submission, feedback, status)',
          'Academy and tutor info management, Kakao Map integration',
          'Role-based dashboards',
        ],
      },
      {
        group: 'Shared Foundation',
        items: ['Co-designed the ERD with the team', 'Overall screen design (UI layout)'],
      },
      {
        group: 'Built on Existing Data',
        items: ['Lecture timetable — visualized the team’s schedule data with FullCalendar'],
      },
      {
        group: 'Team-Wide · Other Members',
        muted: true,
        items: [
          'Requirements analysis and feature scope decisions',
          'Features owned by other members, such as payments, counseling, and attendance',
          'Deployment setup (AWS EC2 · Jenkins)',
          'Integration testing and final presentation',
        ],
      },
    ],
    links: [{ label: 'GitHub', href: 'https://github.com/wjdduddnd0108-ops' }],
    planning: {
      section: 'Planning',
      title: 'Finding What Parents Need in Academy Data',
      steps: [
        { label: 'Original Plan', body: 'An internal management system for directors, front desk staff, and tutors' },
        {
          label: 'My Proposal',
          body: 'Saw that attendance, assignment, and exam data would also help parents, and proposed student and parent features',
        },
        { label: 'Result', body: 'Students check their own assignments and exams; parents check their child’s progress directly' },
      ],
      excluded: {
        title: 'Proposed but Excluded',
        items: 'Search academies by region · View details · Send inquiries',
        body: 'Considering the purpose of an internal management system and the development period, I accepted the team’s view to drop it and focused on core features.',
      },
    },
    examFlow: {
      title: 'Exam System Flow',
      steps: [
        {
          actor: 'Tutor',
          title: 'Create Exam',
          image: khedu('exam-create-1.webp'),
          items: ['Set the exam and time limit', 'Register multiple-choice questions, options, and answers'],
        },
        {
          actor: 'Student',
          title: 'Take Exam',
          image: khedu('exam-solve-1.webp'),
          items: ['Remaining-time timer', 'Auto-save answers', 'Resume after a disconnection'],
        },
        {
          actor: 'Server · DB',
          title: 'Validate · Grade',
          items: [
            'Server-side checks of exam end time and time limits',
            'Auto-grading of multiple-choice questions',
            'Scheduler that auto-closes expired exams and assignments',
          ],
        },
        {
          actor: 'Tutor · Student · Parent',
          title: 'View Results',
          image: khedu('exam-stats-1.webp'),
          items: ['Average, highest, and lowest scores with per-question accuracy', 'Results for students and parents'],
        },
      ],
      coreLabel: 'Core logic I implemented',
      core: [
        'Time-limit validation', 'Answer saving', 'Auto-grading',
        'Auto-closing exams and assignments', 'Per-question accuracy analysis', 'Parent result view',
      ],
    },
    erd: {
      image: khedu('erd.webp'),
      caption: 'Co-designed the ERD with the team.',
      points: [
        {
          title: 'Tutor ↔ Subject Many-to-Many',
          body: 'Subjects were stored in the tutor table, repeating subject names. Moved subjects to ACADEMY_SUBJECT and linked tutors and subjects through a mapping table.',
          tag: 'TUTOR_SUBJECT · composite PK · identifying relationship',
        },
        {
          title: 'Separate Account, Employee, and Tutor Data',
          body: 'Split shared accounts, employee info, and tutor-only profiles to reduce duplication and unnecessary NULLs.',
          tag: 'ACCOUNT → EMPLOYEE → TUTOR',
        },
        {
          title: 'Student – Guardian N:M',
          body: 'Kept guardians in a separate table and linked them to students through a join table, covering siblings and multiple guardians.',
          tag: 'Join table · composite PK · identifying relationship',
        },
      ],
    },
    troubleshooting: [
      {
        title: 'Exam Time Extended by Changing the PC Clock',
        problem:
          'Changing the student’s PC clock increased the remaining time on screen, so the UI alone could not enforce the time limit. A tutor’s question about edge cases made me suspect the PC clock, so I changed it myself and confirmed the issue.',
        cause: 'The time limit relied only on an on-screen timer calculated from the student’s PC clock.',
        solution:
          'Added backend validation: on every answer save and submission, the server checks server time against the earlier of the exam end time and the student’s time limit.',
        result:
          'Changing the PC clock no longer extends the exam, because the server checks the time. I learned that working correctly and staying safe in edge cases are two different things.',
      },
      {
        title: 'Exam Status That Never Ended',
        problem:
          'I built a “Resume Exam” feature so students could come back after a disconnection. But after the deadline, exams and assignments stayed “Published,” and records of students who left stayed “In Progress.”',
        cause:
          'Status changed only on user requests, such as a tutor closing an exam or a student submitting. If no one sent a request, the status stayed the same after the deadline.',
        solution:
          'Added a scheduler that closes expired exams and assignments every day at 00:00 and 12:00, and made the server calculate the exam stage (Scheduled, Available, Ended) from server time whenever it is read.',
        result:
          'Finished exams now show as “Ended,” and the server blocks expired attempts from continuing. I learned that important state changes should be handled on the server, not left only to user actions.',
      },
    ],
    features: [
      {
        group: 'Academy · Tutor Info',
        screens: [
          {
            title: 'Academy Main Page',
            images: [khedu('intro-1.webp'), khedu('intro-2.webp'), khedu('intro-3.webp')],
            body: 'Shows the academy name, introduction, subjects, and history on one page. Loads admin-registered data through an API, as a public page visitors can view without logging in.',
          },
          {
            title: 'Academy Location with Kakao Map',
            images: [khedu('map-1.webp')],
            body: 'Converts the registered address to coordinates and places a marker, with an overlay showing the academy name and address, a large map view, and directions.',
          },
          {
            title: 'Tutor List and Details',
            images: [khedu('tutors-1.webp'), khedu('tutors-2.webp')],
            body: 'Shows tutors as cards with a one-line intro, a detailed intro, and subjects. Employee data and tutor profiles are separated, so only the needed data is combined.',
          },
          {
            title: 'Academy Info Registration · Editing',
            images: [khedu('academy-admin-1.webp'), khedu('academy-admin-2.webp')],
            body: 'Lets admins register and edit the academy name, contact, address, history, subjects, and intro images on a single admin screen.',
          },
          {
            title: 'Tutor Registration · Subject Management',
            images: [khedu('tutor-new-1.webp'), khedu('tutor-edit-1.webp')],
            body: 'Creates a tutor profile from existing employee data and assigns subjects. A mapping table manages the tutor–subject many-to-many relationship, so subject changes are easy to handle.',
          },
        ],
      },
      {
        group: 'Assignments',
        screens: [
          {
            title: 'Assignment Creation (Tutor)',
            images: [khedu('hw-create-1.webp')],
            body: 'Tutors choose a lecture and set the title, description, due date, and attachments. The assignment is given to students in that lecture.',
          },
          {
            title: 'Assignment Submission (Student)',
            images: [khedu('hw-submit-1.webp')],
            body: 'Students submit text and attachments and can edit them until the due date. The deadline is checked on the backend as well as in the UI to control submissions.',
          },
          {
            title: 'Submission Status and Feedback',
            images: [khedu('hw-feedback-1.webp'), khedu('hw-feedback-2.webp')],
            body: 'Shows every student’s submission status for each assignment at once, and lets tutors leave comments as feedback. Students and parents can check the results.',
          },
        ],
      },
      {
        group: 'Exams',
        screens: [
          {
            title: 'Exam Setup and Questions',
            images: [khedu('exam-create-1.webp')],
            body: 'Sets the exam start and end times and the time limit, and manages multiple-choice options and answers per question separately for editing and grading.',
          },
          {
            title: 'Exam Info and Start',
            images: [khedu('exam-intro-1.webp')],
            body: 'Students check the exam period, time limit, number of questions, and total score before starting. Starting creates a per-student attempt record and applies the time limit from that moment.',
          },
          {
            title: 'Taking the Exam',
            images: [khedu('exam-solve-1.webp')],
            body: 'Saves answers per question and lets students jump to any question from the answer sheet. Remaining time is calculated from the exam end time and the attempt start time, and the backend also validates the allowed time. Students can come back within the time limit after a disconnection.',
          },
          {
            title: 'Attempt Status and Exam Analysis',
            images: [khedu('exam-stats-1.webp')],
            body: 'Shows the number of test takers, average, highest, and lowest scores, and a per-question accuracy chart. Questions under 30% accuracy are highlighted to catch wrong answer keys.',
          },
          {
            title: 'Submission and Results',
            images: [khedu('exam-result-1.webp')],
            body: 'After final submission, results are shown based on saved answers and the answer key. Parents can also check whether their child took the exam and the result.',
          },
        ],
      },
      {
        group: 'Dashboards · Timetable',
        screens: [
          {
            title: 'Director / Front Desk Dashboard',
            images: [khedu('dash-admin-1.webp')],
            body: 'Summarizes lectures, assignments, exams, and counseling on one screen, so staff can quickly see what to handle today.',
          },
          {
            title: 'Tutor Dashboard',
            images: [khedu('dash-tutor-1.webp')],
            body: 'Shows only the logged-in tutor’s lectures, assignments, exams, and today’s classes.',
          },
          {
            title: 'Student · Parent Dashboard',
            images: [khedu('dash-student-1.webp')],
            body: 'Students see today’s classes, unsubmitted assignments, and available exams; parents see their linked child’s learning information.',
          },
          {
            title: 'Weekly Timetable by Classroom',
            images: [khedu('timetable-1.webp')],
            body: 'Visualizes the team’s lecture schedule data with FullCalendar, showing a selected classroom’s weekly classes by time slot.',
          },
        ],
      },
    ],
    retrospective: {
      items: [
        {
          title: 'Good Planning Needs Priorities',
          body: 'Learned that beyond proposing features users need, deciding the scope to fit project goals and the schedule is just as important.',
        },
        {
          title: 'Building and Verifying Are Separate Steps',
          body: 'Fixing exam time validation and status errors taught me to verify edge cases, not just normal behavior.',
        },
        {
          title: 'Collaboration Means Aligning Views',
          body: 'I disagreed with teammates in early planning, but we adjusted the scope together, considering feasibility and the schedule.',
        },
      ],
      note: 'We did not secure enough testing time late in development, and errors occurred during the presentation. Since then, I include verification time in the schedule.',
    },
  },
  {
    id: 'khworks',
    label: 'Team Project',
    name: 'KH Works',
    subtitle: 'Corporate Groupware',
    period: '2026.05.26 – 2026.06.23',
    team: '6 members',
    cover: khworks('calendar-1.webp'),
    summary:
      'Built a groupware system that handles scattered work such as schedules, approvals, and messages in one place. Analyzed the features and structure of commercial groupware, then implemented company, department, and personal schedules, approval notifications, messages, and admin features.',
    myRole: 'ERD design; schedule, message, approval list, and admin features',
    stack: ['Spring Boot 3', 'JSP', 'JDBC', 'Java', 'Oracle', 'JavaScript', 'FullCalendar', 'STS4', 'GitHub'],
    roles: [
      'Designed the ERD',
      'Shared work: AOP, member DB design, member CRUD, common CSS',
      'Built the schedule, message, approval list, and admin screens',
      'Implemented server logic and DB handling for my features',
    ],
    links: [{ label: 'GitHub', href: 'https://github.com/wjdduddnd0108-ops' }],
    planning: {
      section: 'Schedule Data Integration',
      steps: [
        { label: 'Raw Data', body: 'Schedule data from the DB was not in a format FullCalendar could use directly' },
        { label: 'Conversion', body: 'Converted it to FullCalendar’s JSON event format (title, start date, end date, etc.)' },
        { label: 'Calendar', body: 'Shows company, department, and personal schedules separately, with click and drag to add' },
      ],
    },
    troubleshooting: [],
    features: [
      {
        group: 'Members',
        screens: [
          {
            title: 'Find ID',
            images: [khworks('find-id-1.webp')],
            body: 'After the user enters a name and email and completes email verification, shows the matching account ID. Blocks the next step if verification is incomplete or the info does not match.',
          },
          {
            title: 'Find Password',
            images: [khworks('find-pw-1.webp')],
            body: 'After email verification, generates a temporary password, updates the account password, and shows the temporary password.',
          },
        ],
      },
      {
        group: 'Schedules',
        screens: [
          {
            title: 'Home Schedule Calendar',
            images: [khworks('calendar-1.webp'), khworks('calendar-2.webp'), khworks('calendar-3.webp'), khworks('calendar-4.webp')],
            body: 'Shows company, department, and personal schedules separately with FullCalendar. Users add schedules by clicking or dragging dates, and edit/delete buttons appear only on regular schedules they wrote. All input forms validate required fields.',
          },
          {
            title: 'Schedule List Page',
            images: [khworks('schedule-list-1.webp'), khworks('schedule-list-2.webp'), khworks('schedule-list-3.webp')],
            body: 'Built a separate list page searchable by period, author, department, title, and schedule type.',
          },
        ],
      },
      {
        group: 'Approvals · Messages',
        screens: [
          {
            title: 'Home Approval List',
            images: [khworks('approval-1.webp'), khworks('approval-2.webp')],
            body: 'Based on permissions, shows pending approvals to admins and the user’s own approval requests to regular employees.',
          },
          {
            title: 'Message List and Alerts',
            images: [khworks('memo-list-1.webp')],
            body: 'Shows the number of received messages in the header, checks for new messages every 3 seconds, and alerts on arrival. Supports search by sender, title, and category, and bulk deletion of read messages.',
          },
          {
            title: 'Message Details and Compose',
            images: [khworks('memo-detail-1.webp'), khworks('memo-detail-2.webp')],
            body: 'Users reply directly with the Reply button, and approval notification messages include a button to the approval details. Admins can send notices to all employees.',
          },
        ],
      },
      {
        group: 'Admin',
        screens: [
          {
            title: 'Header · Position Type Management',
            images: [khworks('admin-types-1.webp')],
            body: 'Lets admins view, add, and delete schedule header types and position types.',
          },
          {
            title: 'Access Log',
            images: [khworks('access-log-1.webp')],
            body: 'Built a page access log showing which IP accessed which page.',
          },
        ],
      },
    ],
    retrospective:
      'This was my first time taking part in the full team development process, from planning to implementation. I regretted not considering mobile environments and not unifying coding styles across the team. This led me to study React’s component-based structure and responsive design, and in KHEDU we separated the frontend and backend to improve consistency in screens and code style.',
  },
  {
    id: 'ounlog',
    label: 'Side Project',
    name: 'OUNLOG',
    subtitle: 'Workout Logging App',
    period: '2026.10.21 – Present',
    team: '2 members (1 planner · 1 developer)',
    cover: ounlog('home-calendar.webp'),
    device: 'phone',
    highlight: 'Released on the App Store',
    summary:
      'A native iOS and Android app for logging workouts by checking off sets at the gym. Built with one planner through AI-assisted development (Claude Code, Codex), using Claude Code as the main development tool, and released on the App Store.',
    myRole: 'All app development with AI tools (design docs · iOS · Android · Firebase · testing · release)',
    facts: ['192 commits', '78 PRs', '166 unit tests'],
    stack: [
      'Swift', 'SwiftUI', 'Kotlin', 'Jetpack Compose',
      'Firebase Auth', 'Cloud Firestore', 'Cloud Storage', 'Claude Code', 'Codex',
    ],
    roles: [
      'Implemented the iOS app (Swift · SwiftUI) with Claude Code',
      'Implemented the Android app (Kotlin · Jetpack Compose) with Claude Code',
      'Added 166 unit tests with Claude Code, applied TestFlight feedback, and handled App Store review and release',
    ],
    links: [
      { label: 'App Store', href: 'https://apps.apple.com/kr/app/%EC%98%A4%EC%9A%B4%EB%A1%9C%EA%B7%B8/id6805850216' },
    ],
    aiWorkflow: {
      title: 'How I Used AI',
      tools: [
        {
          name: 'Claude Code',
          role: 'Main development tool',
          primary: true,
          items: [
            'Wrote the planning doc, screen specs, data model doc, and architecture decision records (ADRs)',
            'Implemented the iOS app, then built the Android app in stages 0–8 from the same specs and Firestore structure',
            'Unit tests, release documents, and App Store review responses',
          ],
        },
        {
          name: 'Codex',
          role: 'Design support',
          items: ['Read the current code and created mockups for onboarding, login, and share cards', 'Created the app mascot'],
        },
        {
          name: 'ChatGPT',
          role: 'Images',
          items: ['Generated illustrations for the 99 built-in exercises', 'Converted them with scripts'],
        },
      ],
      workflow: ['Planning doc', 'Screen specs', 'Domain model', '1 feature = 1 branch = 1 PR'],
      principles: [
        {
          title: 'Docs First, Code Second',
          body: 'If the code differs from the spec, fix the spec first, then implement. This rule is written in CLAUDE.md.',
        },
        {
          title: 'Small PRs, Verified',
          body: 'Split each feature into one branch and one PR, and merged only after the build and tests passed. Android was also split into stages 0–8, each merged through a PR.',
        },
        {
          title: 'Two Platforms, One Data Model',
          body: 'iOS and Android follow the same data model doc and Firestore structure, and the spec notes only platform-specific differences.',
        },
      ],
      images: [
        {
          src: ounlog('design-spec.webp'),
          alt: 'Screen specs',
          caption: 'Screen specs — written before implementation; when the implementation changed, the spec was updated first.',
        },
        {
          src: ounlog('design-overview.webp'),
          alt: 'Per-screen specs',
          caption: 'Per-screen specs — mockups and descriptions managed together',
        },
      ],
    },
    coreFlow: {
      title: 'Core Feature Flow',
      images: [
        { src: ounlog('set-log.webp'), caption: 'Check a set' },
        { src: ounlog('rest-timer.webp'), caption: 'Rest timer' },
        { src: ounlog('rest-alert.webp'), caption: 'Alert even when closed' },
      ],
      steps: [
        {
          title: 'Check a Set → Rest Timer → Alert Even When Closed',
          body: 'Instead of subtracting one second at a time, remaining time is calculated as “end time − now,” so it stays accurate in the background. A local notification is scheduled with the OS when rest starts, and rescheduled on −10s, +10s, or Skip.',
          tag: 'end time − now · local notification rescheduling',
        },
        {
          title: 'Auto-Fill From the Last Workout',
          body: 'When an exercise is added, copies the weight and reps from the most recent day that included it.',
          tag: 'exerciseIds array-contains + date descending + limit 1 · composite index',
        },
        {
          title: 'Calendar Display',
          body: 'Completed and total set counts are calculated on save and stored in the same document. The calendar shows badges from these values without unpacking the set arrays.',
          tag: 'completedSetCount · totalSetCount',
        },
      ],
    },
    dataModel: {
      title: 'Data · Sync Structure',
      tree: [
        ['users/{uid}', ''],
        [' ├─ workouts/{YYYY-MM-DD}', '1 day = 1 document'],
        [' │   ├─ groups[] → entries[] → sets[]', ''],
        [' │   ├─ exerciseIds[]', 'for last-record lookup'],
        [' │   └─ completedSetCount · totalSetCount', 'for calendar badges'],
        [' ├─ exercises/{uuid}', 'custom exercises'],
        [' ├─ exercisePrefs/{id}', 'per-exercise favorites · units'],
        [' └─ dayPhotos/{YYYY-MM-DD}', 'photo of the day'],
      ],
      points: [
        {
          title: 'Date as Document ID',
          body: 'The same date always points to the same document, so a day’s log never splits even across multiple devices.',
          tag: '1 day’s log = 1 read',
        },
        {
          title: 'Sets as Arrays, Not Subcollections',
          body: 'A day’s log is read and written as one document, reducing read and write costs.',
          tag: 'Lower read/write costs',
        },
        {
          title: 'Weight Stored as Entered',
          body: 'Stores the entered value and unit as is, and converts to kg or lb only for display.',
          tag: 'No conversion errors',
        },
        {
          title: 'Name · Body Weight Snapshots',
          body: 'Saves the exercise name and body weight at that time with each log, so past records stay the same even if these change later.',
          tag: 'Past records preserved',
        },
      ],
      login: {
        title: 'Login Flow',
        image: ounlog('login.webp'),
        steps: [
          { label: 'First Launch', body: 'Starts right away with anonymous sign-in' },
          { label: 'Guest', body: 'Guests save data in the same structure' },
          {
            label: 'Account Link',
            body: 'Signing in with Apple or Google links to the anonymous account — the uid stays the same, so no data needs to move',
          },
        ],
      },
      offline: {
        title: 'Offline',
        body: 'Considered SwiftData with custom sync, but conflict handling was too heavy, so chose the Firestore offline cache alone. Writes do not wait for a server response, so the app keeps working even in basement gyms.',
        tag: 'ADR · Firestore offline cache',
      },
    },
    troubleshooting: [
      {
        title: 'Loading Delay Every Time an Exercise Screen Opened',
        problem:
          'Each time an exercise was tapped on Home, a blank screen and loading indicator appeared briefly before the set table. Users switch between exercises often during a workout, so it was very noticeable.',
        cause:
          'The exercise screen re-read the day’s log and last records from the server even though Home already had them, and waited for settings → exercise info → day’s log → last records one by one, stacking up server round-trips. Exercise info and photos were also fetched again on every screen.',
        solution:
          'Passed Home’s data to draw the screen immediately and swapped in fresh values in the background (comparing change counts so edits made during the read are not overwritten); sent unrelated reads in parallel with async let; loaded exercise info once at app launch and merged duplicate requests; and applied changes to Home directly so going back does not trigger another read.',
        result:
          'The exercise screen now opens without waiting. Added 14 loading-behavior tests to verify it, and applied the same approach to the Home, Share, and Settings screens.',
      },
      {
        title: 'App Store Rejection (1.1.0)',
        problem: 'Rejected under Guideline 2.1 because the reviewer could not find the App Tracking Transparency (ATT) prompt.',
        cause: 'The ATT prompt was shown only on the exercise workout screen.',
        solution: 'Moved it to appear as soon as the app becomes active, and to ask again on the next activation if it could not be shown.',
        result: 'Passed re-review with the fixed build.',
      },
    ],
    verification: {
      title: 'Verification',
      summary: ounlog('test-summary.webp'),
      summaryCaption: 'iOS 100/100 · Android 66/66 · 0 failures',
      detail: ounlog('test-detail.webp'),
      items: [
        { title: 'Screen Logic Tested With Fake Repositories', body: 'Screen logic is tested with fake repositories, without Firebase.' },
        { title: 'PR Only After Build · Tests Pass', body: 'Followed a rule of opening a PR only after the build and tests passed.' },
        { title: 'Real-Device Feedback via TestFlight', body: 'Applied feedback collected on real devices through TestFlight.' },
      ],
    },
    features: [
      {
        group: 'Home · Logging',
        screens: [
          {
            title: 'Monthly Calendar',
            images: [ounlog('home-calendar.webp')],
            body: 'Shows a completion badge and set count (N sets) on workout days, so a month of workouts is visible at a glance.',
          },
          {
            title: 'Set Check',
            images: [ounlog('set-log.webp')],
            body: 'Enter weight and reps for each set and check it off. The unit (kg or lb) can be chosen per exercise.',
          },
        ],
      },
      {
        group: 'Rest · Alerts',
        screens: [
          {
            title: 'Rest Timer',
            images: [ounlog('rest-timer.webp')],
            body: 'Checking a set starts the rest timer, which can be adjusted with −10s, +10s, and Skip.',
          },
          {
            title: 'Rest-End Alert',
            images: [ounlog('rest-alert.webp')],
            body: 'An alert arrives when rest ends, even if the app is closed.',
          },
        ],
      },
      {
        group: 'Exercises · Sharing',
        screens: [
          {
            title: 'Exercise Picker',
            images: [ounlog('exercise-picker.webp')],
            body: 'Find exercises among 99 built-in ones with body-part and equipment filters and Korean initial-consonant search.',
          },
          {
            title: 'Share Card',
            images: [ounlog('share-card.webp')],
            body: 'Turns the day’s workout into a share card for Instagram Stories and feed posts.',
          },
        ],
      },
    ],
    retrospective: {
      items: [
        {
          title: 'Docs First, Code Second',
          body: 'Learned that the faster AI writes code, the more easily planning and screens drift apart without a spec to serve as the standard.',
        },
        {
          title: 'Small Steps, Verified by Tests',
          body: 'Split each feature into one PR and merged only after tests passed, keeping AI-generated code in units I could verify.',
        },
        {
          title: 'Lessons After Release',
          body: 'Through an App Store rejection and TestFlight feedback, I handled problems that appear only in real user environments.',
        },
      ],
    },
  },
]
