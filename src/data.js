export const profile = {
  name: 'Arunraja N',
  role: 'Python Developer | AI & Data Science | Backend Developer',
  tagline: 'Building practical applications with Python, backend technologies and Artificial Intelligence.',
  summary:
    'B.Tech Artificial Intelligence and Data Science undergraduate with hands-on experience building AI-powered applications using Python, FastAPI, Flask, React.js, PostgreSQL and MySQL.',
  email: 'arunrajakrishnan12@gmail.com',
  phone: '+91-7305836584',
  github: 'https://github.com/arunraja124-stack',
  linkedin: 'https://www.linkedin.com/in/arunraja-n-54aa142a2',
  resume: 'Arunraja_N_Resume.pdf',
  resumeName: 'Arunraja_N_Resume.pdf',
}

export const education = [
  { title: 'B.Tech, Artificial Intelligence and Data Science', place: 'Ramco Institute of Technology', meta: 'Expected May 2027 · CGPA 7.30' },
  { title: 'Higher Secondary (Class XII)', place: 'St. Michael Matriculation Higher Secondary School, Madurai', meta: '75%' },
]

export const certifications = [
  'Explore Machine Learning using Python – Infosys Springboard (2026)',
  'Data Visualisation: Empowering Business with Effective Insights – Tata (Forage) (2026)',
  'Introduction to Natural Language Processing – Infosys Springboard (2025)',
  'Data Reduction & Exploratory Data Analysis (EDA) – Infosys Springboard (2024)',
]

export const skills = [
  { group: 'Programming Languages', items: ['Python', 'Java', 'SQL'] },
  { group: 'Backend Development', items: ['FastAPI', 'Flask', 'REST APIs'] },
  { group: 'Frontend Development', items: ['React.js', 'HTML', 'CSS', 'JavaScript'] },
  { group: 'Databases', items: ['PostgreSQL', 'MySQL', 'SQL Queries', 'CRUD Operations'] },
  { group: 'AI & Machine Learning', items: ['Google Gemini API', 'Machine Learning', 'Scikit-learn', 'YOLOv8', 'OpenCV', 'NLP'] },
  { group: 'Developer Tools', items: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook'] },
]

export const projects = [
  {
    title: 'HireSense AI',
    subtitle: 'AI-Powered Resume Screening & Job Matching Platform',
    featured: true,
    visual: 'hiresense',
    stack: ['Python', 'FastAPI', 'React.js', 'PostgreSQL', 'AI/LLM'],
    github: 'https://github.com/arunraja124-stack/HireSenseAI',
    live: 'https://hire-sense-ai-rho.vercel.app/',
    description: 'An AI-powered recruitment platform that analyzes resumes against job descriptions and identifies relevant skills and qualifications.',
    images: [
      { src: 'hiresense/home.png', alt: 'HireSense AI landing page' },
      { src: 'hiresense/analysis-upload.png', alt: 'HireSense AI resume and job description upload interface' },
      { src: 'hiresense/resume-insights.png', alt: 'HireSense AI resume insights and matching scores' },
      { src: 'hiresense/evidence-analysis.png', alt: 'HireSense AI resume evidence analysis' },
      { src: 'hiresense/suggestions.png', alt: 'HireSense AI improvement suggestions' },
      { src: 'hiresense/history.png', alt: 'HireSense AI analysis history' },
    ],
    points: [
      'Resume upload and text extraction.',
      'AI-based resume evaluation and candidate ranking.',
      'Secure FastAPI REST APIs with user authentication.',
      'Role-based access and organization-level data isolation.',
    ],
  },
  {
    title: 'Smart Ledger',
    subtitle: 'AI-Based Attendance Register Digitization System',
    featured: true,
    visual: 'ledger',
    stack: ['React.js', 'Python', 'FastAPI', 'OpenCV', 'Tesseract OCR', 'MySQL'],
    github: 'https://github.com/arunraja124-stack/Smartledger',
    description: 'A web application that digitizes handwritten company attendance registers using OCR technology.',
    images: [
      { src: 'smartledger/documents-ocr.png', alt: 'SmartLedger document upload and saved OCR records interface' },
      { src: 'smartledger/login-filled.png', alt: 'SmartLedger sign-in page with account details entered' },
      { src: 'smartledger/login.png', alt: 'SmartLedger sign-in page' },
      { src: 'smartledger/dashboard.png', alt: 'SmartLedger workspace dashboard and analytics' },
      { src: 'smartledger/add-visitor.png', alt: 'SmartLedger form for adding a visitor register entry' },
      { src: 'smartledger/purchases.png', alt: 'SmartLedger purchases management table' },
    ],
    points: [
      'Image upload and OpenCV preprocessing.',
      'Tesseract OCR for text extraction.',
      'FastAPI backend and MySQL attendance records.',
      'React interface for reviewing digitized attendance.',
    ],
  },
  {
    title: 'TaskFlow',
    subtitle: 'Task Management Web Application',
    visual: 'tasks',
    stack: ['Python', 'Flask', 'MySQL', 'REST API', 'Google Gemini API'],
    github: 'https://github.com/arunraja124-stack/TaskFlow',
    points: [
      'Task CRUD, registration and login.',
      'Password hashing, sessions and CSRF protection.',
      'Gemini-powered task suggestions.',
      'Analytics and Excel/PDF exports.',
    ],
  },
  {
    title: 'AI Chatbot System',
    subtitle: 'Web-based chatbot',
    stack: ['Python', 'Flask', 'Google Gemini API'],
    github: 'https://github.com/arunraja124-stack/genai-project',
    points: [
      'Web-based conversational interface.',
      'Flask backend for user queries.',
      'Gemini API integration.',
      'Prompt engineering for generated responses.',
    ],
  },
  {
    title: 'YOLO Retail Product Detection',
    subtitle: 'Retail inventory computer vision system',
    stack: ['Python', 'YOLOv8', 'FastAPI'],
    github: 'https://github.com/arunraja124-stack/retail-yolo-inventory-system',
    images: [
      { src: 'yolo/product-detection-pb.png', alt: 'YOLO retail product detection with analytics for PB products' },
      { src: 'yolo/retail-ai-scanner-cb.png', alt: 'Retail AI Scanner detecting and counting CB products' },
      { src: 'yolo/retail-ai-scanner.png', alt: 'Retail AI Scanner image upload interface' },
    ],
    points: [
      'YOLOv8 retail product detection.',
      'Object identification and localization.',
      'FastAPI model-serving backend.',
    ],
  },
]

export const experience = [
  {
    role: 'AI Intern', company: 'KG Genius Labs', place: 'Coimbatore, Tamil Nadu', dates: 'Jan 2026 – Mar 2026',
    points: ['Collected image datasets for object detection and AI model development.', 'Annotated images with bounding boxes to create labeled data.', 'Prepared and organized labeled datasets for YOLO-based computer vision.'],
  },
  {
    role: 'Java Developer Intern', company: 'Elysium Technologies', place: 'Madurai, Tamil Nadu', dates: 'Jun 2025 – Jul 2025',
    points: ['Developed a Java application applying object-oriented programming principles.', 'Connected the application to a MySQL database using JDBC.', 'Built a Library Management System implementing CRUD operations.'],
  },
  {
    role: 'AI/ML Intern', company: 'Elysium Technologies', place: 'Madurai, Tamil Nadu', dates: 'Feb 2025 – Mar 2025',
    points: ['Performed data preprocessing and transformation to prepare datasets for machine learning.', 'Trained and tested machine learning models using Python and Scikit-learn.', 'Evaluated models by comparing predicted results with actual outcomes.'],
  },
]

export const navLinks = [
  ['Home', '#top'], ['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'],
  ['Experience', '#experience'], ['Education', '#education'], ['Certifications', '#certifications'], ['Contact', '#contact'],
]
