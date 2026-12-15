/**
 * Verified institutional baseline details sourced from official IFET College of Engineering records (ifet.ac.in),
 * paired with clearly flagged sample demonstration data where live database records or unverified figures apply.
 */

export const INSTITUTION_INFO = {
  name: 'IFET College of Engineering',
  status: 'An Autonomous Institution',
  trust: 'Indo French Educational Trust (IFET)',
  establishedYear: 1998,
  affiliation: 'Affiliated to Anna University, Chennai',
  accreditations: [
    'UGC Autonomous Status',
    'NAAC Accredited Institution',
    'NBA Accredited UG Programs (CSE, ECE, EEE)',
  ],
  counsellingCode: '1408',
  location: {
    campus: 'IFET Nagar, Gangarampalayam',
    post: 'Valavanur Post',
    district: 'Villupuram District',
    state: 'Tamil Nadu',
    pincode: '605108',
    country: 'India',
    fullAddress:
      'IFET Nagar, Gangarampalayam, Valavanur Post, Villupuram District, Tamil Nadu — 605108, India',
  },
  contact: {
    phones: ['+91 94421 79456', '+91 94421 85456', '04146 - 231456 / 231457 / 231458'],
    emails: {
      general: 'college@ifet.ac.in',
      placement: 'placement@ifet.ac.in',
      recruitment: 'recruitment@ifet.ac.in',
      alumni: 'alumni@ifet.ac.in',
    },
    website: 'https://www.ifet.ac.in',
  },
  vision:
    'Emerge as a premier institution of excellence, dedicated to shaping students into globally renowned professionals in Engineering and Management.',
  mission: [
    'Delivering exceptional education focused on practical outcomes, ethical values, and societal impact.',
    'Providing state-of-the-art infrastructure to meet the demands of evolving technologies.',
    'Empowering students to achieve sustainable success and fulfill their professional aspirations.',
    'Cultivating an environment that supports faculty in continuous professional growth, research, and collaborative engagement with industry for the benefit of students.',
    'Promoting a holistic development culture, emphasizing leadership, innovation, and entrepreneurship among students.',
  ],
};

export const DEPARTMENTS_CATALOG = [
  {
    code: 'CSE',
    name: 'Computer Science and Engineering',
    degree: 'B.E.',
    accreditation: 'NBA Accredited',
    focus: 'Algorithms, Cloud Systems, Distributed Computing & Cyber Security Specialization',
    iconName: 'Cpu',
    accent: 'from-sky-500/20 to-blue-600/20',
  },
  {
    code: 'AI & DS',
    name: 'Artificial Intelligence and Data Science',
    degree: 'B.Tech.',
    accreditation: 'Autonomous Curriculum',
    focus: 'Statistical Learning, Big Data Analytics, NLP & Generative AI Foundations',
    iconName: 'BrainCircuit',
    accent: 'from-cyan-500/20 to-sky-600/20',
  },
  {
    code: 'AI & ML',
    name: 'Artificial Intelligence and Machine Learning',
    degree: 'B.E.',
    accreditation: 'Autonomous Curriculum',
    focus: 'Deep Learning, Computer Vision, Neural Architectures & Intelligent Systems',
    iconName: 'Sparkles',
    accent: 'from-indigo-500/20 to-cyan-500/20',
  },
  {
    code: 'IT',
    name: 'Information Technology',
    degree: 'B.Tech.',
    accreditation: 'Autonomous Curriculum',
    focus: 'Enterprise Web Engineering, DevOps, Database Systems & Network Security',
    iconName: 'Globe',
    accent: 'from-blue-500/20 to-indigo-600/20',
  },
  {
    code: 'ECE',
    name: 'Electronics and Communication Engineering',
    degree: 'B.E.',
    accreditation: 'NBA Accredited',
    focus: 'VLSI Design, Embedded Systems, IoT Connectivity & Signal Processing',
    iconName: 'Radio',
    accent: 'from-amber-500/20 to-blue-600/20',
  },
  {
    code: 'EEE',
    name: 'Electrical and Electronics Engineering',
    degree: 'B.E.',
    accreditation: 'NBA Accredited',
    focus: 'Power Systems, Smart Grids, Electric Vehicles & Industrial Automation',
    iconName: 'Zap',
    accent: 'from-yellow-500/20 to-sky-600/20',
  },
  {
    code: 'MECH',
    name: 'Mechanical Engineering',
    degree: 'B.E.',
    accreditation: 'Autonomous Curriculum',
    focus: 'CAD/CAM, Robotics, Thermal Engineering & Smart Manufacturing',
    iconName: 'Cog',
    accent: 'from-slate-400/20 to-blue-600/20',
  },
  {
    code: 'CIVIL',
    name: 'Civil Engineering',
    degree: 'B.E.',
    accreditation: 'Autonomous Curriculum',
    focus: 'Structural Engineering, Sustainable Materials & Geospatial Surveying',
    iconName: 'Building2',
    accent: 'from-emerald-500/20 to-blue-600/20',
  },
  {
    code: 'S&H',
    name: 'Science and Humanities',
    degree: 'Foundation',
    accreditation: 'Core Department',
    focus: 'Applied Mathematics, Physics, Chemistry & Professional Communication',
    iconName: 'Atom',
    accent: 'from-sky-400/20 to-indigo-500/20',
  },
  {
    code: 'MBA',
    name: 'Management Studies',
    degree: 'M.B.A.',
    accreditation: 'PG Program',
    focus: 'Business Analytics, Finance, Operations, HR & Technology Leadership',
    iconName: 'Briefcase',
    accent: 'from-amber-400/20 to-indigo-600/20',
  },
];

// Clearly marked sample demonstration placement highlights (no unverified institutional numbers invented)
export const PLACEMENT_HIGHLIGHTS_DEMO = {
  isDemoData: true,
  notice:
    'Sample demonstration layout. Connect official Training & Placement Cell records in the Admin Portal to publish verified placement statistics.',
  pillars: [
    {
      label: 'Placement Cell Contact',
      value: 'placement@ifet.ac.in',
      detail: 'Dedicated Training & Placement Cell coordinating campus drives & skill readiness',
      verified: true,
    },
    {
      label: 'Placement Readiness Track',
      value: 'Aptitude + DSA + Soft Skills',
      detail: 'Structured semester-wise industry training integrated into the Autonomous curriculum',
      verified: false,
    },
    {
      label: 'Campus Drive Portal',
      value: 'Sample Metric Placeholder',
      detail: 'Live drive tracker, eligibility filtering & student offers synced via MySQL backend',
      verified: false,
    },
    {
      label: 'Industry Collaborations',
      value: 'Sample Partner Showcase',
      detail: 'Internships, Centre-of-Excellence workshops & technical mentoring sessions',
      verified: false,
    },
  ],
  sampleTracks: [
    {
      role: 'Software Development & Cloud Engineering',
      focus: 'Full-Stack Java/Spring Boot, React, SQL & System Design',
      departments: 'CSE, IT, AI & DS, AI & ML',
    },
    {
      role: 'Core Embedded, VLSI & Automation',
      focus: 'Embedded C, IoT Gateways, PCB Prototyping & Industrial PLC',
      departments: 'ECE, EEE, MECH',
    },
    {
      role: 'Infrastructure & Management Consulting',
      focus: 'BIM/CAD Workflows, Project Controls & Business Analytics',
      departments: 'CIVIL, MBA',
    },
  ],
};

export const SAMPLE_EVENTS_PREVIEW = [
  {
    id: 'evt-1',
    title: 'IFET Autonomous Tech Symposium (Sample Event)',
    category: 'Technical',
    dateLabel: 'Sample Schedule — Connect Backend',
    venue: 'Main Auditorium, IFET Nagar',
    description:
      'Paper presentations, coding sprints, and hardware prototype expo across engineering departments.',
    isDemo: true,
  },
  {
    id: 'evt-2',
    title: 'AI & Industry 4.0 Hands-On Bootcamp (Sample Event)',
    category: 'Workshop',
    dateLabel: 'Sample Schedule — Connect Backend',
    venue: 'AI & Data Science Innovation Lab',
    description:
      'Practical workshop on applied machine learning, cloud APIs, and responsible AI workflows.',
    isDemo: true,
  },
  {
    id: 'evt-3',
    title: 'Campus Placement Readiness & Alumni Connect (Sample Event)',
    category: 'Career',
    dateLabel: 'Sample Schedule — Connect Backend',
    venue: 'Placement & Seminar Block',
    description:
      'Mock technical interviews, resume clinics, and career mentoring with alumni engineers.',
    isDemo: true,
  },
];
