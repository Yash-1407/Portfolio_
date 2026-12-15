import type { DimensionId } from '../components/NeuralBackground';

export type RoleId = 'sde' | 'ds' | 'da' | 'ai' | 'devops' | 'java' | 'python';

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  score: string;
  period: string;
  highlight?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  mode: string;
  domain: string;
  bullets: string[];
  roleBullets?: Partial<Record<RoleId, string[]>>;
  tags: string[];
  credentialNote?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'Full Stack' | 'AI & ML' | 'Data Science' | 'Backend & Cloud' | 'Business Intelligence';
  origin: string;
  description: string;
  highlights: string[];
  tech: string[];
  githubUrl: string;
  liveUrl?: string;
  featured?: boolean;
  accent: 'cyan' | 'violet' | 'emerald' | 'amber';
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  category: 'AI & ML' | 'Full Stack' | 'Cloud & Azure' | 'IT & Systems';
  description: string;
  skills: string[];
}

export interface AchievementGroup {
  id: string;
  title: string;
  icon: 'trophy' | 'users' | 'medal' | 'rocket';
  accent: 'cyan' | 'violet' | 'emerald' | 'amber';
  items: {
    title: string;
    detail: string;
    badge?: string;
  }[];
}

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  topics?: string[];
}

export interface SkillCluster {
  title: string;
  accent: 'cyan' | 'violet' | 'emerald' | 'amber';
  skills: string[];
}

export interface RoleProfile {
  id: RoleId;
  shortName: string;
  title: string;
  dimension: DimensionId;
  universeTag: string;
  resumePath: string;
  resumeDownloadName: string;
  objective: string;
  focusLine: string;
  statHighlights: { label: string; value: string }[];
  skillClusters: SkillCluster[];
  experienceOrder: string[];
  projectOrder: string[];
  certOrder: string[];
}

export const PROFILE = {
  name: 'Yash Waghmare',
  fullName: 'Yash Dattatray Waghmare',
  handle: 'Yash-1407',
  headline: 'Software Developer • AI/ML • Data Science • DevOps',
  roles: [
    'Data Scientist & ML Engineer',
    'Data Analyst & BI Developer',
    'AI & Multi-Agent Engineer',
    'DevOps & Cloud Builder',
    'Java & Python Backend Developer',
    'Full-Stack Software Engineer',
  ],
  objective:
    'Computer Science & Engineering undergraduate (8.51 CGPA) with hands-on industry internships across Data Analytics, Data Science, Full-Stack Java, DevOps, and Azure AI — shipping production web apps, LLM multi-agent systems, and ML pipelines.',
  college: 'N B Navale Sinhgad College of Engineering, Solapur',
  location: 'Solapur / Pune, Maharashtra, India',
  email: 'yashuwaghmare19@gmail.com',
  phone: '+91-9623033519',
  githubUrl: 'https://github.com/Yash-1407',
  linkedinUrl: 'https://www.linkedin.com/in/yash-waghmare-826357270',
  legacyPortfolioUrl: 'https://yashwaghmare.netlify.app',
  avatarUrl: 'https://avatars.githubusercontent.com/u/149671953?v=4',
  stats: [
    { label: 'Public Repos', value: '27+' },
    { label: 'B.Tech CGPA', value: '8.51' },
    { label: 'Internships', value: '5' },
    { label: 'Certifications', value: '6' },
  ],
};

export const ROLE_PROFILES: Record<RoleId, RoleProfile> = {
  ds: {
    id: 'ds',
    shortName: 'Data Science',
    title: 'Data Scientist',
    dimension: 'nebula',
    universeTag: 'EARTH-DS // PREDICTIVE ML REALM',
    resumePath: '/resumes/Yash Waghmare DS.pdf',
    resumeDownloadName: 'Yash_Waghmare_Data_Science_Resume.pdf',
    objective:
      'Aspiring Data Scientist with hands-on experience in end-to-end ML pipelines, statistical modelling, and AI-driven systems. Skilled in Python, Scikit-learn, deep learning, and cloud ML platforms—from experimentation to deployment and monitoring.',
    focusLine: 'XGBoost • SMOTE (ROC-AUC 0.98+) • SHAP • Scikit-learn • TensorFlow • IRJMETS Paper',
    statHighlights: [
      { label: 'Fraud ROC-AUC', value: '0.98+' },
      { label: 'B.Tech CGPA', value: '8.51' },
      { label: 'Research Paper', value: 'IRJMETS' },
      { label: 'DS/DA Internships', value: '2' },
    ],
    skillClusters: [
      {
        title: 'ML & Statistical Modeling',
        accent: 'violet',
        skills: [
          'Supervised & Unsupervised ML',
          'XGBoost',
          'Random Forest',
          'Feature Engineering',
          'Model Tuning',
          'SMOTE',
          'Anomaly Detection',
          'Hypothesis & A/B Testing',
        ],
      },
      {
        title: 'Deep Learning, NLP & Python',
        accent: 'cyan',
        skills: [
          'Python',
          'Pandas & NumPy',
          'Scikit-learn',
          'TensorFlow / Keras',
          'ANN & CNN',
          'Transfer Learning',
          'TF-IDF & Sentiment Analysis',
          'Hugging Face',
          'SciPy & Statsmodels',
        ],
      },
      {
        title: 'Data Engineering & Cloud MLOps',
        accent: 'emerald',
        skills: [
          'PostgreSQL & MySQL',
          'ETL & Data Pipelines',
          'Azure ML Studio',
          'Azure Cognitive Services',
          'Supabase & Firebase',
          'Docker',
          'GitHub Actions',
          'AWS',
        ],
      },
      {
        title: 'Visualization & Research',
        accent: 'amber',
        skills: ['Matplotlib', 'Seaborn', 'Plotly', 'SHAP Explainability', 'Jupyter & Colab', 'Agile'],
      },
    ],
    experienceOrder: ['mavix', 'access-million', 'kiran', 'edunet', 'mssquare'],
    projectOrder: ['carbonmeter-ai', 'ccfds', 'ai-avengers', 'sales-bi-dashboard', 'bynry-backend', 'jarvis-desk', 'nextjs-recipe', 'usf', 'agrocraft'],
    certOrder: ['ibm-ai', 'azure-ml', 'azure-cv', 'azure-serverless', 'google-it', 'devtown-fs'],
  },
  da: {
    id: 'da',
    shortName: 'Data Analyst',
    title: 'Data Analyst & BI Specialist',
    dimension: 'cybernova',
    universeTag: 'EARTH-DA // ANALYTICS & BI REALM',
    resumePath: '/resumes/Yash Waghmare DA.pdf',
    resumeDownloadName: 'Yash_Waghmare_Data_Analyst_Resume.pdf',
    objective:
      'Aspiring Data Analyst with hands-on experience in EDA, statistical modelling, and data visualization. Proficient in Python, SQL, and BI tools with a strong foundation in machine learning and predictive analytics. Eager to convert raw data into actionable insights.',
    focusLine: 'Power BI • Tableau • DAX • SQL & MySQL Tuning • EDA • Sales & Market KPI Dashboards',
    statHighlights: [
      { label: 'Access Million', value: '6 Mos' },
      { label: 'B.Tech CGPA', value: '8.51' },
      { label: 'BI & Data Builds', value: '10+' },
      { label: 'Research Paper', value: 'IRJMETS' },
    ],
    skillClusters: [
      {
        title: 'Data Analysis & Statistical ML',
        accent: 'emerald',
        skills: [
          'Exploratory Data Analysis (EDA)',
          'Hypothesis Testing',
          'Regression & Forecasting',
          'Classification & Clustering',
          'Predictive Modelling',
          'Feature Engineering',
        ],
      },
      {
        title: 'BI, Visualization & SQL',
        accent: 'cyan',
        skills: [
          'Power BI',
          'Tableau',
          'DAX Measures',
          'SQL & MySQL (JOINs / Indexing)',
          'Matplotlib',
          'Seaborn',
          'Plotly',
          'KPI Reporting',
        ],
      },
      {
        title: 'Python Data Stack',
        accent: 'violet',
        skills: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Jupyter Notebook', 'Data Cleaning'],
      },
      {
        title: 'Cloud & Workflow Tools',
        accent: 'amber',
        skills: ['Azure ML Studio', 'AWS', 'Firebase', 'Docker', 'Git & GitHub', 'CI/CD', 'Agile'],
      },
    ],
    experienceOrder: ['access-million', 'mavix', 'kiran', 'edunet', 'mssquare'],
    projectOrder: ['sales-bi-dashboard', 'carbonmeter-ai', 'ccfds', 'ai-avengers', 'bynry-backend', 'nextjs-recipe', 'usf', 'jarvis-desk', 'agrocraft'],
    certOrder: ['ibm-ai', 'azure-ml', 'azure-cv', 'google-it', 'azure-serverless', 'devtown-fs'],
  },
  ai: {
    id: 'ai',
    shortName: 'AI Engineer',
    title: 'AI & LLM Systems Engineer',
    dimension: 'nebula',
    universeTag: 'EARTH-AI // MULTI-AGENT NEXUS',
    resumePath: '/resumes/Yash Waghmare AI (2).pdf',
    resumeDownloadName: 'Yash_Waghmare_AI_Engineer_Resume.pdf',
    objective:
      'Motivated AI Engineer with hands-on experience building and deploying intelligent systems using LLMs, multi-agent orchestration, and ML pipelines. Proficient in Python, LLM APIs (OpenAI, Groq, Hugging Face), prompt engineering, and cloud deployment.',
    focusLine: 'Groq Llama 3 • OpenAI & Hugging Face • Multi-Agent Orchestration • RAG • Azure Cognitive Services',
    statHighlights: [
      { label: 'Hackathons', value: '10+' },
      { label: 'MIT Honor', value: 'AI Avengers' },
      { label: 'B.Tech CGPA', value: '8.51' },
      { label: 'AI/Cloud Certs', value: '4+' },
    ],
    skillClusters: [
      {
        title: 'AI & LLM Engineering',
        accent: 'violet',
        skills: [
          'LLM APIs (Groq, OpenAI, Hugging Face)',
          'Multi-Agent Systems',
          'LLM Orchestration',
          'Prompt Engineering',
          'RAG Systems',
          'LangChain (basics)',
          'Fine-Tuning Concepts',
        ],
      },
      {
        title: 'ML, Vision & Evaluation',
        accent: 'cyan',
        skills: [
          'Scikit-learn',
          'TensorFlow / Keras',
          'XGBoost',
          'CNNs & Transfer Learning',
          'Azure Cognitive Services (CV & OCR)',
          'SHAP & ROC-AUC / F1 / RMSE',
        ],
      },
      {
        title: 'Backend AI & Cloud MLOps',
        accent: 'emerald',
        skills: [
          'Python & FastAPI',
          'Node.js & REST APIs',
          'PostgreSQL & Supabase RLS',
          'Azure ML Studio',
          'Docker & GitHub Actions',
          'Render & Vercel',
        ],
      },
      {
        title: 'Python Ecosystem & Tools',
        accent: 'amber',
        skills: ['Pandas', 'NumPy', 'SciPy', 'Matplotlib & Seaborn', 'Git/GitHub', 'Postman', 'Linux CLI'],
      },
    ],
    experienceOrder: ['access-million', 'mavix', 'edunet', 'kiran', 'mssquare'],
    projectOrder: ['ai-avengers', 'carbonmeter-ai', 'ccfds', 'jarvis-desk', 'bynry-backend', 'sales-bi-dashboard', 'nextjs-recipe', 'usf', 'agrocraft'],
    certOrder: ['ibm-ai', 'azure-ml', 'azure-cv', 'azure-serverless', 'google-it', 'devtown-fs'],
  },
  devops: {
    id: 'devops',
    shortName: 'DevOps',
    title: 'DevOps & Cloud Engineer',
    dimension: 'supernova',
    universeTag: 'OMEGA-OPS // SUPERSPACE INFRA',
    resumePath: '/resumes/Yash Waghmare DevOps.pdf',
    resumeDownloadName: 'Yash_Waghmare_DevOps_Resume.pdf',
    objective:
      'DevOps Engineer (Fresher) with hands-on experience in Docker containerization, CI/CD automation, cloud deployment (AWS, Azure), and Linux environments. Skilled in Python scripting, REST APIs, and database management for reliable deployment pipelines.',
    focusLine: 'Docker • GitHub Actions • Jenkins • CI/CD Pipelines • AWS & Azure Serverless • Linux CLI',
    statHighlights: [
      { label: 'Cloud Platforms', value: 'AWS/Azure' },
      { label: 'B.Tech CGPA', value: '8.51' },
      { label: 'Azure Certs', value: '3' },
      { label: 'Public Repos', value: '27+' },
    ],
    skillClusters: [
      {
        title: 'DevOps & CI/CD Automation',
        accent: 'amber',
        skills: [
          'Docker Containerization',
          'GitHub Actions',
          'Jenkins',
          'CI/CD Pipelines',
          'Build & Release Automation',
          'Linux CLI',
          'Git & GitHub',
        ],
      },
      {
        title: 'Cloud Infrastructure',
        accent: 'cyan',
        skills: [
          'AWS',
          'Azure Functions (Serverless)',
          'Azure ML Studio',
          'Azure Cognitive Services',
          'Vercel',
          'Render',
        ],
      },
      {
        title: 'Scripting, APIs & Data',
        accent: 'emerald',
        skills: ['Python Scripting', 'Node.js', 'FastAPI', 'REST APIs', 'ETL Pipelines', 'Postman'],
      },
      {
        title: 'Databases & BaaS',
        accent: 'violet',
        skills: ['PostgreSQL', 'MySQL', 'Supabase (RLS)', 'Firebase', 'Agile Delivery'],
      },
    ],
    experienceOrder: ['mssquare', 'edunet', 'access-million', 'kiran', 'mavix'],
    projectOrder: ['ai-avengers', 'carbonmeter-ai', 'nextjs-recipe', 'bynry-backend', 'ccfds', 'jarvis-desk', 'usf', 'sales-bi-dashboard', 'agrocraft'],
    certOrder: ['azure-serverless', 'azure-ml', 'azure-cv', 'google-it', 'devtown-fs', 'ibm-ai'],
  },
  java: {
    id: 'java',
    shortName: 'Java Developer',
    title: 'Java Backend & Full-Stack Developer',
    dimension: 'prime',
    universeTag: 'EARTH-JAVA // ENTERPRISE CORE',
    resumePath: '/resumes/Yash Waghmare Java.pdf',
    resumeDownloadName: 'Yash_Waghmare_Java_Developer_Resume.pdf',
    objective:
      'Java Developer (Fresher) with hands-on experience in backend engineering, relational database design, REST API development, and full-stack web applications. Proficient in Java, SQL, Spring Boot, and modern cloud deployment tools.',
    focusLine: 'Core Java & OOP • Spring Boot & JSP • MySQL/PostgreSQL Query Tuning • REST APIs • Docker',
    statHighlights: [
      { label: 'Java Training', value: 'Kiran Acad' },
      { label: 'B.Tech CGPA', value: '8.51' },
      { label: 'Public Repos', value: '27+' },
      { label: 'DB Optimization', value: 'SQL/JOINs' },
    ],
    skillClusters: [
      {
        title: 'Java & Backend Engineering',
        accent: 'cyan',
        skills: [
          'Java (Core Java, OOP)',
          'Spring Boot',
          'JSP',
          'REST APIs',
          'API Validation',
          'Schema Design',
          'Node.js',
        ],
      },
      {
        title: 'Relational Databases & BaaS',
        accent: 'emerald',
        skills: [
          'MySQL',
          'PostgreSQL',
          'Query Optimization (Indexing, JOINs)',
          'Supabase RLS',
          'Firebase',
        ],
      },
      {
        title: 'Frontend & Web Integration',
        accent: 'violet',
        skills: ['React.js', 'Next.js', 'TypeScript', 'JavaScript', 'HTML5 / CSS3'],
      },
      {
        title: 'Cloud, DevOps & Practices',
        accent: 'amber',
        skills: ['Docker', 'GitHub Actions', 'CI/CD', 'AWS', 'Azure Functions', 'Postman', 'Linux CLI'],
      },
    ],
    experienceOrder: ['kiran', 'access-million', 'edunet', 'mssquare', 'mavix'],
    projectOrder: ['carbonmeter-ai', 'ai-avengers', 'nextjs-recipe', 'bynry-backend', 'usf', 'agrocraft', 'ccfds', 'sales-bi-dashboard', 'jarvis-desk'],
    certOrder: ['devtown-fs', 'azure-serverless', 'google-it', 'ibm-ai', 'azure-ml', 'azure-cv'],
  },
  python: {
    id: 'python',
    shortName: 'Python Developer',
    title: 'Python Backend & Pipeline Developer',
    dimension: 'cybernova',
    universeTag: 'EARTH-PY // AUTOMATION & APIS',
    resumePath: '/resumes/Yash Waghmare Python.pdf',
    resumeDownloadName: 'Yash_Waghmare_Python_Developer_Resume.pdf',
    objective:
      'Python Developer (Fresher) with hands-on experience in Python scripting, backend REST APIs, data processing pipelines, and cloud-deployed applications. Proficient in Python, SQL, and modern automation tools.',
    focusLine: 'Python • FastAPI & REST APIs • ETL & ML Pipelines • PostgreSQL • Docker & Render',
    statHighlights: [
      { label: 'Python Repos', value: '10+' },
      { label: 'B.Tech CGPA', value: '8.51' },
      { label: 'MIT Honor', value: 'AI Avengers' },
      { label: 'Internships', value: '5' },
    ],
    skillClusters: [
      {
        title: 'Python & Backend APIs',
        accent: 'emerald',
        skills: ['Python', 'FastAPI (basics)', 'REST APIs', 'ETL & Data Pipelines', 'Automation Scripting', 'Node.js'],
      },
      {
        title: 'Python Data & ML Libraries',
        accent: 'violet',
        skills: ['Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib & Seaborn', 'Plotly', 'SciPy', 'TensorFlow/Keras'],
      },
      {
        title: 'Databases & Web Stack',
        accent: 'cyan',
        skills: ['PostgreSQL', 'MySQL', 'Supabase', 'Firebase', 'Next.js', 'React.js', 'JavaScript'],
      },
      {
        title: 'Cloud, DevOps & Tools',
        accent: 'amber',
        skills: ['Docker', 'GitHub Actions', 'CI/CD', 'AWS', 'Microsoft Azure', 'Render & Vercel', 'Postman', 'Linux CLI'],
      },
    ],
    experienceOrder: ['access-million', 'mavix', 'kiran', 'edunet', 'mssquare'],
    projectOrder: ['ai-avengers', 'carbonmeter-ai', 'bynry-backend', 'ccfds', 'jarvis-desk', 'nextjs-recipe', 'sales-bi-dashboard', 'usf', 'agrocraft'],
    certOrder: ['ibm-ai', 'azure-ml', 'azure-serverless', 'google-it', 'azure-cv', 'devtown-fs'],
  },
  sde: {
    id: 'sde',
    shortName: 'SDE / Full-Stack',
    title: 'Software Development Engineer (SDE)',
    dimension: 'prime',
    universeTag: 'EARTH-616 // PRIME FULL-STACK',
    resumePath: '/resumes/Yash Waghmare SDE.pdf',
    resumeDownloadName: 'Yash_Waghmare_SDE_Resume.pdf',
    objective:
      'Aspiring Software Developer with hands-on experience in fullstack web development, object-oriented programming, and modern frameworks like React.js, Node.js, and Spring Boot. Strong foundation in data structures, algorithms, and problem solving.',
    focusLine: 'React.js • Next.js • TypeScript • Node.js • Java Spring Boot • DSA & OOP • Docker & AWS',
    statHighlights: [
      { label: 'Public Repos', value: '27+' },
      { label: 'B.Tech CGPA', value: '8.51' },
      { label: 'Real-Time Apps', value: '10+' },
      { label: 'Certifications', value: '6' },
    ],
    skillClusters: [
      {
        title: 'Full-Stack & Web Engineering',
        accent: 'cyan',
        skills: ['React.js', 'Next.js', 'TypeScript', 'Node.js', 'Java & OOP', 'Spring Boot', 'JSP', 'REST APIs', 'PHP'],
      },
      {
        title: 'AI, ML & Data Science',
        accent: 'violet',
        skills: ['Python', 'Multi-Agent AI', 'LLM Orchestration', 'Scikit-learn', 'Pandas & NumPy', 'Azure ML & Cognitive Services'],
      },
      {
        title: 'Databases, Cloud & DevOps',
        accent: 'emerald',
        skills: ['PostgreSQL', 'MySQL', 'Supabase & Firebase', 'AWS', 'Docker', 'Jenkins', 'CI/CD', 'Git & GitHub'],
      },
      {
        title: 'Core CS & Leadership',
        accent: 'amber',
        skills: ['Data Structures & Algorithms', 'Agile Methodologies', 'Problem Solving', 'Team Leadership', 'Event Coordination'],
      },
    ],
    experienceOrder: ['access-million', 'kiran', 'mavix', 'mssquare', 'edunet'],
    projectOrder: ['carbonmeter-ai', 'ai-avengers', 'ccfds', 'usf', 'nextjs-recipe', 'bynry-backend', 'jarvis-desk', 'sales-bi-dashboard', 'agrocraft'],
    certOrder: ['devtown-fs', 'ibm-ai', 'google-it', 'azure-serverless', 'azure-cv', 'azure-ml'],
  },
};

export const ROLE_ORDER: RoleId[] = ['sde', 'ds', 'da', 'ai', 'devops', 'java', 'python'];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Tech in Computer Science & Engineering',
    institution: 'N B Navale Sinhgad College of Engineering',
    location: 'Solapur, Maharashtra',
    score: '8.51 CGPA',
    period: '2022 – 2026',
    highlight: 'Core Focus: Full-Stack Engineering, AI/ML, Data Science, DSA, DevOps & IRJMETS Research',
  },
  {
    degree: 'Higher Secondary Certificate (HSC — Science)',
    institution: 'S.E.S Junior College of Science',
    location: 'Solapur, Maharashtra',
    score: '54%',
    period: '2022',
  },
  {
    degree: 'Secondary School Certificate (SSC)',
    institution: 'Padmashree Sumatibai English Medium Technical School',
    location: 'Solapur, Maharashtra',
    score: '75.40%',
    period: '2020',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'access-million',
    role: 'Data Analyst Intern',
    company: 'Access Million (Premium Marketing Services)',
    period: '29 Mar 2026 – 29 Sep 2026',
    mode: 'On-site (Kothrud, Pune)',
    domain: 'Data Analytics & Marketing',
    bullets: [
      'Analyzed marketing campaign and customer datasets to track key performance metrics, clean raw data, and support data-driven campaign optimization.',
      'Automated recurring data cleaning, transformation, and reporting workflows while structuring analytical datasets for marketing operations.',
    ],
    roleBullets: {
      devops: [
        'Automated data cleaning and reporting workflows for marketing campaign datasets to improve data reliability.',
        'Structured and maintained analytical datasets to support recurring performance tracking and team operations.',
      ],
      da: [
        'Analyzed marketing campaign and customer datasets to track key performance metrics and support data-driven decisions.',
        'Cleaned, structured, and visualized marketing data to build reports and dashboards for campaign optimization.',
      ],
    },
    tags: ['Data Analysis', 'Marketing Analytics', 'KPI Dashboards', 'Data Cleaning', 'Python / SQL'],
    credentialNote:
      'Verified Completion (29 Mar 2026 – 29 Sep 2026) • Ram Krishna Paramhans Nagar, DP Road, Kothrud, Pune 411038 • Ref: priyanka@accessmillion.com',
  },
  {
    id: 'mavix',
    role: 'Data Science Intern',
    company: 'Mavix Technologies',
    period: 'Dec 2025 – Mar 2026',
    mode: 'On-site (Pune)',
    domain: 'Data Science & ML',
    bullets: [
      'Developed end-to-end ML pipelines from data ingestion to model evaluation; benchmarked classification and regression models (Gradient Boosting, Decision Trees, Logistic Regression) via cross-validation.',
      'Built Matplotlib/Seaborn dashboards to visualize trends and selected production-ready models based on precision, recall, and F1 metrics.',
    ],
    tags: ['Python', 'Scikit-learn', 'EDA', 'Cross-Validation', 'Matplotlib & Seaborn'],
  },
  {
    id: 'kiran',
    role: 'FullStack Java Intern',
    company: 'Kiran Academy',
    period: 'Dec 2025 – Mar 2026',
    mode: 'On-site (Pune)',
    domain: 'Full-Stack Java & Databases',
    bullets: [
      'Developed web applications using Java, Spring Boot, JSP, and MySQL while engineering backend REST APIs and deployment workflows.',
      'Designed and optimized relational MySQL schemas and SQL queries (indexing and JOIN tuning) with API-layer data validation and integrity checks.',
    ],
    roleBullets: {
      ds: [
        'Designed and optimized relational schemas and SQL queries for data-heavy APIs ensuring reliable storage for ML workflows.',
        'Applied API-layer data validation and integrity checks to maintain consistent, high-quality training data for ML models.',
      ],
      da: [
        'Designed and optimized MySQL schemas and REST APIs; improved query performance via indexing and JOIN tuning.',
        'Integrated data validation layers in backend workflows ensuring data quality and consistency in MySQL databases.',
      ],
    },
    tags: ['Java', 'Spring Boot', 'JSP', 'MySQL Indexing & JOINs', 'REST APIs'],
  },
  {
    id: 'edunet',
    role: 'AI & Cloud Intern',
    company: 'Edunet Foundation (Microsoft Azure)',
    period: 'Jan 2025 – Feb 2025',
    mode: 'Virtual',
    domain: 'Cloud AI & Serverless',
    bullets: [
      'Built a Computer Vision application on Azure Cognitive Services using pre-trained models for image classification, object detection, and OCR in a cloud-native environment.',
      'Designed an automated ML pipeline on Azure ML Studio and deployed a scalable Node.js serverless REST API on Azure Functions for real-time ingestion.',
    ],
    tags: ['Azure Cognitive Services', 'Azure ML Studio', 'Azure Functions', 'Node.js Serverless', 'Computer Vision'],
  },
  {
    id: 'mssquare',
    role: 'DevOps Intern',
    company: 'MSSQUARE',
    period: 'June 2025 – July 2025',
    mode: 'Virtual',
    domain: 'DevOps & CI/CD',
    bullets: [
      'Gained hands-on exposure to modern DevOps practices including Git version control, CI/CD automation concepts, and cloud environments.',
      'Implemented repository management workflows, build automation scripts, and streamlined deployment pipelines.',
    ],
    tags: ['CI/CD', 'Git & GitHub', 'Docker', 'Build Automation', 'Cloud'],
  },
];

export const EARLIER_INTERNSHIP_PROGRAMS = [
  'IBM & Edunet Foundation (AI & ML)',
  'Prodigy InfoTech',
  'CodeAlpha',
  'CodeSoft',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'carbonmeter-ai',
    title: 'CarbonMeter & CarbonMeterAI',
    subtitle: 'AI-Powered Carbon Footprint Prediction & Analytics Suite',
    category: 'Full Stack',
    origin: 'Group-Initiated • IRJMETS Paper',
    description:
      'AI-powered full-stack platform integrating Groq Llama 3, regression forecasting models (RMSE, MAE, R²), Recharts dashboards, Supabase Row-Level Security (RLS), and simulated blockchain carbon credits via Ethers.js.',
    highlights: [
      'Integrated Groq Llama 3 for natural language emission insights & sustainability tips',
      'Built ML regression forecasting (RMSE, MAE, R²) with Supabase RLS & real-time subscriptions',
      'Research paper accepted in IRJMETS, sponsored by Mavix IT Solutions, Pune',
    ],
    tech: ['Next.js', 'TypeScript', 'Python', 'Groq Llama 3', 'Scikit-learn', 'Supabase RLS', 'Ethers.js'],
    githubUrl: 'https://github.com/Yash-1407/CarbonMeterAI',
    liveUrl: 'https://carbon-meter-ai.vercel.app',
    featured: true,
    accent: 'emerald',
  },
  {
    id: 'ai-avengers',
    title: 'AI Avengers',
    subtitle: 'Multi-Agent AI Orchestration System (MIT Hackathon Honor)',
    category: 'AI & ML',
    origin: 'Self-Initiated • Project of Honor',
    description:
      'Multi-agent AI system integrating specialized agents for research synthesis, image generation, and response aggregation with unified LLM provider switching, fallback handling, and real-time Render streaming.',
    highlights: [
      'Architected prompt routing, context management, and response scoring across models',
      'Unified multiple LLM APIs behind an abstraction layer with fallback handling on Render',
      'Awarded Project of Honor at MIT Hackathon',
    ],
    tech: ['Python', 'Multi-Agent AI', 'LLM APIs', 'REST Streaming', 'Render', 'Vercel'],
    githubUrl: 'https://github.com/Yash-1407/AI-Avengers',
    liveUrl: 'https://ai-avengers.vercel.app',
    featured: true,
    accent: 'violet',
  },
  {
    id: 'ccfds',
    title: 'Credit Card Fraud Detection System',
    subtitle: 'Imbalanced Anomaly Classification & SHAP Explainability',
    category: 'Data Science',
    origin: 'Self-Initiated • ROC-AUC 0.98+',
    description:
      'Machine learning fraud detection pipeline handling severe class skew with SMOTE & undersampling, benchmarking Logistic Regression, Random Forest, and XGBoost with SHAP feature importance.',
    highlights: [
      'Resolved class imbalance via SMOTE & undersampling, achieving ROC-AUC 0.98+',
      'Benchmarked Logistic Regression, Random Forest, and XGBoost classifiers',
      'Applied SHAP-based explainability to surface top fraud predictors for deployment',
    ],
    tech: ['Python', 'XGBoost', 'Scikit-learn', 'SMOTE', 'SHAP', 'Pandas'],
    githubUrl: 'https://github.com/Yash-1407/EDUNET-P3',
    featured: true,
    accent: 'cyan',
  },
  {
    id: 'sales-bi-dashboard',
    title: 'Sales & Market Trend Dashboard',
    subtitle: 'Interactive Business Intelligence & DAX Analytics',
    category: 'Business Intelligence',
    origin: 'Self-Initiated • BI Portfolio',
    description:
      'Business Intelligence dashboard aggregating sales, revenue, and customer segmentation data with KPI cards, drill-down filters, and MoM/YoY DAX trend calculations.',
    highlights: [
      'Built KPI cards, interactive drill-down filters, and multi-segment trend charts',
      'Applied DAX measures for MoM/YoY comparisons enabling stakeholder self-service reporting',
      'Reduced manual reporting effort through automated KPI aggregation',
    ],
    tech: ['Power BI', 'Tableau', 'DAX', 'SQL', 'Data Visualization'],
    githubUrl: 'https://github.com/Yash-1407',
    featured: true,
    accent: 'amber',
  },
  {
    id: 'usf',
    title: 'Uttam Social Foundation (USF)',
    subtitle: 'Non-Profit Digital Presence & Community Platform',
    category: 'Full Stack',
    origin: 'Community Impact • Live',
    description:
      'Modern, responsive web platform built for Uttam Social Foundation to showcase social initiatives, community programs, and outreach efforts.',
    highlights: [
      'Clean, accessible UI tailored for community engagement',
      'Live production deployment on Vercel',
    ],
    tech: ['JavaScript', 'React', 'Responsive UI', 'Vercel'],
    githubUrl: 'https://github.com/Yash-1407/USF',
    liveUrl: 'https://uttamsocialfoundation.vercel.app',
    accent: 'amber',
  },
  {
    id: 'jarvis-desk',
    title: 'JarvisDesk',
    subtitle: 'AI-Assisted Productivity & Workspace Hub',
    category: 'AI & ML',
    origin: 'Self-Initiated • Live',
    description:
      'Smart assistant workspace designed to streamline developer workflows, task automation, and intelligent desk interactions.',
    highlights: [
      'Interactive assistant workflows hosted on Replit',
      'Modular task & command handling architecture',
    ],
    tech: ['AI Assistant', 'Automation', 'Replit', 'Full-Stack'],
    githubUrl: 'https://github.com/Yash-1407/JarvisDesk',
    liveUrl: 'https://replit.com/@yashwaghmare191/JarvisDesk',
    accent: 'violet',
  },
  {
    id: 'bynry-backend',
    title: 'Bynry Backend Case Study',
    subtitle: 'Scalable Python Backend & API Architecture',
    category: 'Backend & Cloud',
    origin: 'Engineering Case Study',
    description:
      'Backend service implementation focusing on clean API design, data modeling, and robust business logic in Python.',
    highlights: [
      'Structured RESTful endpoints & validation',
      'Modular backend architecture for maintainability',
    ],
    tech: ['Python', 'REST APIs', 'Backend Architecture', 'SQL'],
    githubUrl: 'https://github.com/Yash-1407/bynry-_-backend-case-study',
    accent: 'cyan',
  },
  {
    id: 'nextjs-recipe',
    title: 'Next.js PostgreSQL Recipe Library',
    subtitle: 'Cached Full-Stack Recipe Platform',
    category: 'Full Stack',
    origin: 'Cloud & Caching Build',
    description:
      'Recipe library built with Next.js, PostgreSQL, Aiven for high-speed caching, and Netlify edge deployment.',
    highlights: [
      'PostgreSQL persistence paired with Aiven caching layer',
      'Serverless deployment pipeline on Netlify',
    ],
    tech: ['Next.js', 'PostgreSQL', 'Aiven Cache', 'Netlify'],
    githubUrl: 'https://github.com/Yash-1407/nextjs-netlify',
    accent: 'emerald',
  },
  {
    id: 'agrocraft',
    title: 'AgroCraft',
    subtitle: 'Direct-to-Farmer E-Commerce Platform',
    category: 'Full Stack',
    origin: 'Academic / Social Build',
    description:
      'Full-stack e-commerce web application empowering farmers to list and sell agricultural produce directly.',
    highlights: [
      'Product catalog, cart, and order management workflows',
      'Server-side PHP & relational database integration',
    ],
    tech: ['PHP', 'JavaScript', 'HTML5', 'CSS3', 'MySQL'],
    githubUrl: 'https://github.com/Yash-1407/AgroCraft',
    accent: 'amber',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'ibm-ai',
    title: 'AI & ML Internship',
    issuer: 'IBM & Edunet Foundation',
    category: 'AI & ML',
    description:
      'Hands-on training in supervised/unsupervised machine learning pipelines, model evaluation, tuning, and cloud AI deployment.',
    skills: ['AI Development', 'Machine Learning', 'Python', 'Deployment'],
  },
  {
    id: 'azure-ml',
    title: 'Machine Learning Pipelines with Azure ML Studio',
    issuer: 'Microsoft Azure',
    category: 'AI & ML',
    description:
      'Designed, trained, and monitored automated ML pipelines for classification and regression tasks using Azure ML Studio.',
    skills: ['Azure ML Studio', 'ML Pipelines', 'Model Training'],
  },
  {
    id: 'azure-cv',
    title: 'Built a Computer Vision App using Azure Cognitive Services',
    issuer: 'Microsoft Azure',
    category: 'Cloud & Azure',
    description:
      'Deployed cloud-native Computer Vision application using pre-trained models for image classification, object detection, and OCR.',
    skills: ['Computer Vision', 'OCR', 'Azure Cognitive Services'],
  },
  {
    id: 'azure-serverless',
    title: 'Azure: Created a REST API using NodeJS Serverless Functions',
    issuer: 'Microsoft Azure',
    category: 'Cloud & Azure',
    description:
      'Designed and deployed scalable serverless REST APIs powered by Node.js on Microsoft Azure Functions for real-time ingestion.',
    skills: ['Azure Functions', 'Node.js', 'Serverless', 'REST API'],
  },
  {
    id: 'devtown-fs',
    title: 'Fullstack Development Program',
    issuer: 'Devtown',
    category: 'Full Stack',
    description: 'Built and deployed real-time, data-integrated full-stack web applications using React.js and Node.js.',
    skills: ['React.js', 'Node.js', 'Full-Stack', 'REST APIs'],
  },
  {
    id: 'google-it',
    title: 'IT Support Professional Certificate',
    issuer: 'Google (Coursera)',
    category: 'IT & Systems',
    description: 'Comprehensive systems administration, networking, Linux infrastructure, troubleshooting, and security.',
    skills: ['Networking', 'Linux / Systems', 'Infrastructure', 'Security'],
  },
];

export const ACHIEVEMENTS: AchievementGroup[] = [
  {
    id: 'academic-tech',
    title: 'Research, Hackathons & Technical Excellence',
    icon: 'trophy',
    accent: 'cyan',
    items: [
      {
        title: 'Project of Honor — MIT Hackathon (AI Avengers)',
        detail: 'Recognized for multi-agent AI architecture and live streaming execution at MIT Hackathon.',
        badge: 'Hackathon Honor',
      },
      {
        title: 'Research Paper Accepted — IRJMETS',
        detail: 'Authored research paper on AI-driven carbon footprint estimation (CarbonMeter), sponsored by Mavix IT Solutions, Pune.',
        badge: 'Published Research',
      },
      {
        title: 'Winner — Umang 2K23 & Quiz 2023',
        detail: 'Secured 1st place at Umang 2K23 and Quiz 2023; competed across 10+ national-level AI/ML & tech hackathons.',
        badge: '10+ Hackathons',
      },
      {
        title: '1st Prize — Quiz Contest at STP Workshop (Twice)',
        detail: 'Two-time 1st Prize winner demonstrating rapid technical & analytical recall.',
        badge: '2x Champion',
      },
    ],
  },
  {
    id: 'leadership',
    title: 'Leadership & Event Management',
    icon: 'users',
    accent: 'violet',
    items: [
      {
        title: 'Coordinator — 1st International Conference on Silk Fibroin',
        detail: 'Coordinated logistics, speaker schedules, and operations for an international academic conference.',
        badge: 'International',
      },
      {
        title: 'Coordinated 10+ Successful Events',
        detail: 'Led planning, team delegation, and execution across 10+ technical and non-technical events.',
        badge: '10+ Events',
      },
      {
        title: 'Vice-Captain — Department Football Team',
        detail: 'Led team strategy, training discipline, and on-field coordination.',
        badge: 'Vice-Captain',
      },
    ],
  },
  {
    id: 'sports',
    title: 'Sports & Athletics',
    icon: 'medal',
    accent: 'emerald',
    items: [
      {
        title: 'Runner-Up — Football at Umang 2K23',
        detail: 'Helped lead department squad to a podium finish at Umang 2K23.',
        badge: 'Runner-Up',
      },
      {
        title: 'Interdepartmental Sports Competitor',
        detail: 'Active participant across interdepartmental athletic tournaments and team events.',
        badge: 'Athletics',
      },
    ],
  },
  {
    id: 'engineering',
    title: 'Engineering & Open-Source Velocity',
    icon: 'rocket',
    accent: 'amber',
    items: [
      {
        title: '10+ Real-Time Projects Shipped',
        detail: 'Built production-deployed web apps, AI multi-agent systems, BI dashboards, and ML pipelines.',
        badge: '10+ Live Builds',
      },
      {
        title: '5 Core Industry & Cloud Internships',
        detail: 'Completed Access Million (Data Analyst), Mavix Technologies (Data Science), Kiran Academy (FullStack Java), Edunet Microsoft Azure (AI & Cloud), and MSSQUARE (DevOps).',
        badge: 'Multi-Domain',
      },
      {
        title: '27+ Public GitHub Repositories',
        detail: 'Consistent open-source contributions spanning TypeScript, Python, Java, Jupyter, and PHP.',
        badge: 'GitHub Yash-1407',
      },
    ],
  },
];

export const FALLBACK_GITHUB_REPOS: GitHubRepo[] = [
  {
    id: 1,
    name: 'CarbonMeterAI',
    description: 'AI-powered carbon footprint estimation & analytics platform',
    html_url: 'https://github.com/Yash-1407/CarbonMeterAI',
    homepage: 'https://carbon-meter-ai.vercel.app',
    language: 'TypeScript',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-04-08T12:40:06Z',
  },
  {
    id: 2,
    name: 'AI-Avengers',
    description: 'Multi-agent AI orchestration system for research, image generation & synthesis',
    html_url: 'https://github.com/Yash-1407/AI-Avengers',
    homepage: 'https://ai-avengers.vercel.app',
    language: 'Python',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-03-08T08:19:00Z',
  },
  {
    id: 3,
    name: 'USF',
    description: 'Web platform for Uttam Social Foundation',
    html_url: 'https://github.com/Yash-1407/USF',
    homepage: 'https://uttamsocialfoundation.vercel.app',
    language: 'JavaScript',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-09-15T19:05:00Z',
  },
  {
    id: 4,
    name: 'Top-Mentor-Assignments',
    description: 'Data Science & Machine Learning notebooks and assignments',
    html_url: 'https://github.com/Yash-1407/Top-Mentor-Assignments',
    homepage: null,
    language: 'Jupyter Notebook',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-11-15T10:23:57Z',
  },
  {
    id: 5,
    name: 'bynry-_-backend-case-study',
    description: 'Python backend case study & API engineering',
    html_url: 'https://github.com/Yash-1407/bynry-_-backend-case-study',
    homepage: null,
    language: 'Python',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-01-20T06:24:21Z',
  },
  {
    id: 6,
    name: 'nextjs-netlify',
    description: 'Recipe library built with Next.js, PostgreSQL, Aiven for Caching and Netlify',
    html_url: 'https://github.com/Yash-1407/nextjs-netlify',
    homepage: null,
    language: 'TypeScript',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2025-06-30T20:56:52Z',
  },
];
