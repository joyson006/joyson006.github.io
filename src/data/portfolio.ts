/**
 * Central portfolio data for Joyson Peter — AI Data Engineer.
 * Every fact on the site comes from this file (built from the resume). Update it here and the whole site follows.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

/** Prefix for files in /public so the site works on GitHub Pages sub-paths. */
const asset = (p: string) => `${import.meta.env.BASE_URL}${p.replace(/^\//, '')}`;

export const profile = {
  fullName: 'Joyson Peter',
  displayName: 'Joyson Peter',
  /** Big title in the hero and opening sequence — always the full name. */
  heroName: 'JOYSON PETER',
  seriesTag: 'AI DATA ENGINEER',
  /** Fictional studio card shown at the very start of the opening sequence. */
  originalLabel: 'A JOYSON PETER ORIGINAL',
  /** Headline used across the site. Employer job titles live in `experience[].role`. */
  role: 'AI Data Engineer',
  tagline: ['Azure Databricks', 'Microsoft Fabric', 'PySpark', 'Generative AI', 'SQL'],
  intro:
    'An AI Data Engineer with around 4 years of experience building Azure data solutions with Azure Databricks, Azure Data Factory, Microsoft Fabric, PySpark, Generative AI and SQL — ETL modernization, lakehouse development and performance tuning, now extended with LLM-based document intelligence and RAG.',
  location: 'Bengaluru',
  /** Leave empty to hide email buttons. */
  email: 'joysonpeter007@gmail.com',
  links: {
    /** Leave empty to hide LinkedIn buttons. */
    linkedin: 'https://www.linkedin.com/in/joyson-peter-287786200',
  },
  resumePdf: asset('/assets/Joyson_Peter_Resume.pdf'),
  resumeFileName: 'Joyson_Peter_Resume.pdf',
  /** Pages of the resume PDF rendered as images for the on-site viewer (regenerate when the PDF changes). */
  resumePages: [asset('/assets/resume-page-1.webp')],
  portrait: {
    src: asset('/assets/portrait-720.webp'),
    srcSet: `${asset('/assets/portrait-420.webp')} 420w, ${asset('/assets/portrait-720.webp')} 720w, ${asset('/assets/portrait-1100.webp')} 1100w`,
    alt: 'Portrait of Joyson Peter',
  },
  /** Short facts used by the hero, About and resume panels. */
  yearsExperience: '~4',
  careerSpan: '2022 – Present',
  primaryStack: 'Databricks · PySpark · SQL',
};

export const education = [
  {
    school: 'Mar Athanasius College of Engineering',
    place: 'Kothamangalam, Kerala',
    degree: 'Master of Computer Applications (MCA)',
    period: '2020 – 2022',
    score: '',
  },
  {
    school: 'Christ College',
    place: 'Irinjalakuda, Kerala',
    degree: 'B.Sc. Mathematics',
    period: '2017 – 2020',
    score: '',
  },
];

export const experience = [
  {
    company: 'Vsquare Systems',
    role: 'Data Engineer – Databricks',
    place: 'Kochi',
    period: 'Oct 2025 – Present',
    points: [
      'Developed scalable ETL/ELT pipelines using Azure Databricks, PySpark, Python and Spark SQL to modernize legacy data workloads into a Lakehouse architecture.',
      'Build and maintain Raw/Bronze, Trusted/Silver and Curated/Gold data layers, standardizing data for downstream analytics and consumption.',
      'Developed Python-based document extraction workflows to process PDFs and images using PDFPlumber, BeautifulSoup, OCR/Tesseract, APIs and LLM-based extraction, transforming unstructured source documents into structured, analytics-ready Delta tables in Databricks.',
      'Explored Retrieval-Augmented Generation (RAG), embedding models, vector representations and LLM integration within Databricks to enable semantic search, contextual data retrieval and AI-driven insights from structured and unstructured data.',
      'Optimized PySpark and SQL workloads using partitioning, efficient joins, caching and cluster-level tuning, reducing pipeline execution time by up to 40%.',
      'Developed end-to-end data pipelines from development through testing and deployment, applying reusable design patterns, clean coding standards and production-grade practices.',
      'Automated workflow orchestration with Databricks Workflows and Unity Catalog; perform data validation, reconciliation, debugging and operational support to improve pipeline stability.',
      'Performed extensive data validation, reconciliation and testing activities, improving data accuracy and ensuring reliable ingestion across multiple transformation layers.',
      'Improved pipeline maintainability and operational efficiency by developing reusable data engineering components and standardized transformation utilities.',
      'Debugged and optimized Databricks data pipelines and job workflows, improving processing stability, reducing job failures and enhancing overall workflow performance.',
    ],
  },
  {
    company: 'Cognizant',
    role: 'Data Engineer – Azure Databricks',
    place: 'Kochi',
    period: 'Jun 2023 – Oct 2025',
    points: [
      'Migrated legacy Informatica ETL workflows to Azure Databricks using PySpark and Spark SQL, integrating Azure Data Factory (ADF) for end-to-end pipeline orchestration.',
      'Developed and maintained ADF pipeline objects and configurations for full/incremental loads; configured ADF linked services and data movement between Azure File Share, ADLS Gen2 and Azure SQL.',
      'Built reusable orchestration patterns and supported pipeline execution, troubleshooting and production operations across the Azure data platform.',
      'Implemented Delta Lake data processing with partitioning, Z-Ordering and schema evolution to improve storage layout and query performance.',
      'Automated data validation and reconciliation using Python and SQL, reducing manual QA effort by 50% and improving data quality across ETL workflows.',
      'Performed job debugging, monitoring and operational support using Azure tooling, GitHub and Jira; also supported AWS integrations with S3, Glue, Athena, Lambda, SQS and SNS.',
    ],
  },
  {
    company: 'Cognizant',
    role: 'Big Data & PySpark Intern',
    place: 'Kochi',
    period: 'Mar 2022 – Jul 2022',
    points: ['Gained hands-on experience with Big Data technologies and PySpark, building foundational data engineering knowledge.'],
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  /** Short label shown on the card corner (company / phase). */
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  /** Leave empty to hide the "Result / Impact" panel. Only resume-backed numbers go here. */
  metrics: Metric[];
  github?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants' | 'layers' | 'migrate' | 'chat';
};

/**
 * In career order: Cognizant (1 → 2), then Vsquare Systems (3 → 4).
 * Every bullet is mapped from the resume or the stated project context; numbers appear only where the resume gives them.
 */
export const projects: Project[] = [
  {
    id: 'aws-databricks-pipelines',
    title: 'AWS & Databricks Data Pipeline Development',
    year: 'Cognizant',
    genre: 'Cognizant • AWS • Data Pipelines',
    logline: 'My first engagement at Cognizant: developing and running data pipelines on AWS, with early hands-on work in Databricks and PySpark.',
    stack: ['AWS S3', 'AWS Glue', 'Athena', 'Lambda', 'SQS', 'SNS', 'CloudWatch', 'Databricks', 'PySpark', 'SQL'],
    build: [
      'Developed and maintained data pipeline components on AWS, using S3 for storage, Glue for processing and Athena for querying.',
      'Worked on event-driven pipeline integrations built with Lambda, SQS and SNS.',
      'Monitored pipeline runs and debugged job failures with CloudWatch, tracking work through Jira.',
      'Applied PySpark and SQL on Databricks for data processing — the foundation for the Azure Databricks migration that followed.',
    ],
    features: ['S3-based data storage', 'Glue and Athena processing and querying', 'Event-driven integration with Lambda, SQS and SNS', 'Pipeline monitoring with CloudWatch'],
    metrics: [],
    palette: { from: '#1a0d02', via: '#8a4a07', to: '#0a0806', accent: '#ffb547' },
    motif: 'flow',
  },
  {
    id: 'informatica-to-databricks',
    title: 'Informatica to Azure Databricks Migration',
    year: 'Cognizant',
    genre: 'Cognizant • ETL Modernization • Azure',
    logline: 'My major project at Cognizant: migrating legacy Informatica ETL to Azure Databricks with PySpark, orchestrated by Azure Data Factory on ADLS Gen2.',
    stack: ['Azure Databricks', 'PySpark', 'Spark SQL', 'Azure Data Factory', 'ADLS Gen2', 'Azure SQL', 'Azure File Share', 'Delta Lake', 'Informatica', 'GitHub'],
    build: [
      'Migrated legacy Informatica ETL mappings and workflows to Azure Databricks, rebuilding the transformation logic in PySpark and Spark SQL.',
      'Developed and maintained Azure Data Factory pipeline objects and configurations for full and incremental loads.',
      'Configured ADF linked services and data movement between Azure File Share, ADLS Gen2 and Azure SQL.',
      'Built reusable orchestration patterns for end-to-end pipeline execution.',
      'Implemented Delta Lake processing with partitioning, Z-Ordering and schema evolution to improve storage layout and query performance.',
      'Automated data validation and reconciliation with Python and SQL, reducing manual QA effort by 50% and improving data quality across ETL workflows.',
      'Debugged and monitored migrated jobs with Azure tooling, with code and delivery managed through GitHub and Jira.',
    ],
    features: ['Informatica mappings rebuilt in PySpark', 'ADF orchestration for full and incremental loads', 'Delta Lake with Z-Ordering and schema evolution', 'Automated validation and reconciliation'],
    metrics: [{ value: '50%', label: 'less manual QA effort through automated validation' }],
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'migrate',
  },
  {
    id: 'onprem-to-cloud-warehouse',
    title: 'On-Premises to Cloud Data Warehouse Modernization',
    year: 'Vsquare Systems',
    genre: 'Vsquare Systems • Lakehouse • Snowflake',
    logline: 'On-premises SQL Server data processed through a Bronze, Silver and Gold Medallion architecture on Azure Databricks, with curated datasets loaded into Snowflake.',
    stack: ['Azure Databricks', 'PySpark', 'Spark SQL', 'Python', 'SQL Server', 'Delta Lake', 'Snowflake', 'Databricks Workflows', 'Unity Catalog'],
    build: [
      'Developed scalable ETL/ELT pipelines in Azure Databricks with PySpark, Python and Spark SQL to modernize on-premises SQL Server workloads into a Lakehouse architecture.',
      'Built and maintained the Raw/Bronze, Trusted/Silver and Curated/Gold layers, standardizing data for downstream consumption.',
      'Loaded curated Gold datasets into Snowflake, giving downstream AI/ML and analytics work a cloud warehouse to build on.',
      'Optimized PySpark and SQL workloads using partitioning, efficient joins, caching and cluster-level tuning, reducing pipeline execution time by up to 40%.',
      'Took pipelines end to end, from development through testing and deployment, applying reusable design patterns and clean coding standards.',
      'Automated orchestration with Databricks Workflows and Unity Catalog.',
      'Performed data validation, reconciliation and testing across the transformation layers to keep ingestion accurate and reliable.',
      'Developed reusable data engineering components and standardized transformation utilities, and debugged job workflows to reduce failures.',
    ],
    features: ['SQL Server to cloud Lakehouse', 'Medallion architecture (Bronze, Silver, Gold)', 'Curated data delivered to Snowflake', 'Workflow orchestration and Unity Catalog governance'],
    metrics: [{ value: 'Up to 40%', label: 'shorter pipeline execution time after tuning' }],
    palette: { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' },
    motif: 'layers',
  },
  {
    id: 'genai-life-sciences',
    title: 'GenAI-Powered Life Sciences Internal Project',
    year: 'Vsquare · Current',
    genre: 'Vsquare Systems • Generative AI • Life Sciences',
    logline: 'My current internal project: a Life Sciences application on Databricks whose Scientific Review Copilot AI Assistant lets reviewers ask questions of Gold-layer study data in plain language.',
    stack: ['Databricks Genie', 'Unity Catalog', 'Metric Views', 'Delta Lake', 'PySpark', 'Python', 'LLMs', 'RAG', 'OCR / Tesseract'],
    build: [
      'Work as part of the project team on understanding, improving and maintaining the Scientific Review Copilot and its AI Assistant.',
      'Work on the Medallion pipeline that prepares the Gold-layer tables the assistant answers from.',
      'Build the semantic layer over Gold data with Unity Catalog metric views and derived views, so measures are defined once and answered consistently.',
      'Configure the Databricks Genie agent behind the conversational analytics: instructions, example queries and benchmark questions.',
      'Developed Python document-extraction workflows for PDFs and images using PDFPlumber, BeautifulSoup, OCR/Tesseract, APIs and LLM-based extraction, producing analytics-ready Delta tables.',
      'Explored Retrieval-Augmented Generation, embedding models and LLM integration within Databricks for semantic search over structured and unstructured data.',
    ],
    features: ['Conversational analytics with Databricks Genie', 'Semantic and metric views on Unity Catalog', 'Answers grounded in Gold-layer data', 'LLM-based document extraction to Delta tables', 'Internal project, in progress'],
    metrics: [],
    palette: { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' },
    motif: 'chat',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  /** Official badge artwork in /public/assets/badges. Leave empty when no official file is available. */
  badge?: string;
  /** Certificate URL. Leave '' for now — "View certificate" stays visible and becomes a live link once filled in. */
  link: string;
};

/** Certificate pages. Leave '' where a link is not available yet — "View certificate" still shows. */
const CERT_LINKS = {
  databricksProfessional: 'https://credentials.databricks.com/c3c02818-2443-473c-a436-0fcbcae3b749#acc.B9epDS65',
  databricksAssociate: 'https://credentials.databricks.com/bcb26ff7-c2b7-4dd4-b36e-f007867201cc#acc.4MSFaZAo',
  awsCloudPractitioner: 'https://www.credly.com/badges/bc780b8a-81bf-4bfb-9d7d-52e83c5c6e6c/linked_in?t=sfii81',
  databricksGenAI: 'https://credentials.databricks.com/6a4c6af7-9af7-4fa2-8753-d82ceb8d81b4?username=joysonpeter201671',
  fabricDataEngineer: '',
  hackerrankPython: '',
};

/** Top Moments — shown in this order. */
export const achievements: Achievement[] = [
  {
    id: 'databricks-pro',
    title: 'Databricks Certified Data Engineer Professional',
    org: 'Databricks',
    detail: 'Advanced, production-grade data engineering on Databricks.',
    laurel: 'Professional',
    badge: asset('/assets/badges/databricks-data-engineer-professional.png'),
    link: CERT_LINKS.databricksProfessional,
  },
  {
    id: 'databricks-genai',
    title: 'Databricks Certified Generative AI Engineer Associate',
    org: 'Databricks',
    detail: 'Building LLM-powered and RAG solutions on Databricks.',
    laurel: 'Generative AI',
    badge: asset('/assets/badges/databricks-generative-ai-engineer-associate.png'),
    link: CERT_LINKS.databricksGenAI,
  },
  {
    id: 'databricks-associate',
    title: 'Databricks Certified Data Engineer Associate',
    org: 'Databricks',
    detail: 'Core data engineering on the Databricks Lakehouse.',
    laurel: 'Associate',
    badge: asset('/assets/badges/databricks-data-engineer-associate.png'),
    link: CERT_LINKS.databricksAssociate,
  },
  {
    id: 'dp-700',
    title: 'Microsoft Certified Fabric Data Engineer Associate',
    org: 'Microsoft · DP-700',
    detail: 'Data engineering on Microsoft Fabric.',
    laurel: 'Associate',
    badge: asset('/assets/badges/microsoft-certified-associate.svg'),
    link: CERT_LINKS.fabricDataEngineer,
  },
  {
    id: 'aws-ccp',
    title: 'AWS Certified Cloud Practitioner',
    org: 'Amazon Web Services · CLF-C02',
    detail: 'Foundational knowledge of the AWS Cloud.',
    laurel: 'Foundational',
    badge: asset('/assets/badges/aws-certified-cloud-practitioner.png'),
    link: CERT_LINKS.awsCloudPractitioner,
  },
  {
    id: 'hackerrank',
    title: 'HackerRank Certified Python Gold Badge',
    org: 'HackerRank',
    detail: '5-star gold badge in Python.',
    laurel: 'Gold Badge · 5 Stars',
    badge: asset('/assets/badges/hackerrank-python-gold.png'),
    link: CERT_LINKS.hackerrankPython,
  },
];

export type Certification = { issuer: string; name: string; full: string; link?: string };

/** Certifications list — shown one per line, in this order. */
export const certifications: Certification[] = [
  { issuer: 'Databricks', name: 'Certified Data Engineer Professional', full: 'Databricks Certified Data Engineer Professional' },
  { issuer: 'Databricks', name: 'Certified Generative AI Engineer Associate', full: 'Databricks Certified Generative AI Engineer Associate', link: CERT_LINKS.databricksGenAI },
  { issuer: 'Databricks', name: 'Certified Data Engineer Associate', full: 'Databricks Certified Data Engineer Associate' },
  { issuer: 'Microsoft', name: 'Certified Fabric Data Engineer Associate (DP-700)', full: 'Microsoft Certified Fabric Data Engineer Associate' },
  { issuer: 'AWS', name: 'AWS Certified Cloud Practitioner (CLF-C02)', full: 'AWS Certified Cloud Practitioner' },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

/** Built from the resume's Technical Skills, plus Microsoft Fabric and Generative AI. */
export const skillCategories: SkillCategory[] = [
  {
    id: 'azure-databricks-fabric',
    title: 'Azure, Databricks & Microsoft Fabric',
    subtitle: 'The cloud data platform',
    skills: [
      { name: 'Azure Databricks', mono: 'Db', note: 'Primary' },
      { name: 'Microsoft Fabric', mono: 'Fb', note: 'Certified' },
      { name: 'Azure Data Factory (ADF)', mono: 'Df' },
      { name: 'ADLS Gen2', mono: 'Ad' },
      { name: 'Azure SQL', mono: 'Sq' },
      { name: 'Unity Catalog', mono: 'Uc' },
      { name: 'Databricks Workflows', mono: 'Wf' },
      { name: 'Azure File Share', mono: 'Fs' },
      { name: 'Blob Storage', mono: 'Bl' },
    ],
  },
  {
    id: 'data-engineering',
    title: 'Data Engineering',
    subtitle: 'Code that moves data',
    skills: [
      { name: 'PySpark', mono: 'Ps', note: 'Daily' },
      { name: 'Spark SQL', mono: 'Ss' },
      { name: 'Python', mono: 'Py' },
      { name: 'SQL', mono: 'Sq' },
      { name: 'Delta Lake', mono: 'Dl' },
      { name: 'ETL / ELT', mono: 'Et' },
      { name: 'Pipeline Orchestration', mono: 'Po' },
      { name: 'Data Quality', mono: 'Dq' },
      { name: 'Performance Tuning', mono: 'Pt' },
    ],
  },
  {
    id: 'genai',
    title: 'Generative AI',
    subtitle: 'AI on the lakehouse',
    skills: [
      { name: 'LLMs', mono: 'Ll' },
      { name: 'RAG', mono: 'Rg' },
      { name: 'AI-Powered Document Intelligence', mono: 'Di' },
      { name: 'Databricks Genie', mono: 'Gn' },
      { name: 'Claude', mono: 'Cl' },
    ],
  },
  {
    id: 'aws',
    title: 'AWS',
    subtitle: 'Cross-cloud',
    skills: [
      { name: 'S3', mono: 'S3' },
      { name: 'EC2', mono: 'Ec' },
      { name: 'Lambda', mono: 'La' },
      { name: 'Glue', mono: 'Gl' },
      { name: 'Athena', mono: 'At' },
      { name: 'CloudWatch', mono: 'Cw' },
      { name: 'SQS', mono: 'Sq' },
      { name: 'SNS', mono: 'Sn' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'Shipping the work',
    skills: [
      { name: 'GitHub', mono: 'Gh' },
      { name: 'Bitbucket Cloud', mono: 'Bb' },
      { name: 'Jira', mono: 'Ji' },
      { name: 'Talend Management Console', mono: 'Tm' },
      { name: 'GitHub Copilot', mono: 'Cp' },
      { name: 'ChatGPT', mono: 'Gp' },
    ],
  },
];

/**
 * Factual cross-references shown when a skill card is hovered/tapped:
 * where the skill appears in experience or certifications.
 */
export const skillEvidence: Record<string, string[]> = {
  'Azure Databricks': ['Vsquare Systems', 'Cognizant', 'Databricks Data Engineer Professional'],
  'Azure Data Factory (ADF)': ['Cognizant — full & incremental load pipelines'],
  'Azure SQL': ['Cognizant — ADF data movement'],
  'ADLS Gen2': ['Cognizant — ADF data movement'],
  'Azure File Share': ['Cognizant — ADF data movement'],
  'Unity Catalog': ['Vsquare — orchestration & governance', 'Life Sciences project — metric views'],
  'Databricks Workflows': ['Vsquare — automated workflow orchestration'],
  'Databricks Genie': ['Life Sciences project — conversational analytics'],
  'Microsoft Fabric': ['Microsoft Certified Fabric Data Engineer Associate (DP-700)'],
  PySpark: ['Vsquare Systems', 'Cognizant — Informatica migration', 'Cognizant internship'],
  'Spark SQL': ['Vsquare Systems', 'Cognizant — Informatica migration'],
  Python: ['Vsquare — document extraction workflows', 'HackerRank Python Gold Badge'],
  SQL: ['Cognizant — automated validation & reconciliation'],
  'Delta Lake': ['Cognizant — partitioning, Z-Ordering, schema evolution', 'Vsquare — Delta tables'],
  'ETL / ELT': ['Vsquare — legacy workloads to Lakehouse', 'Cognizant — Informatica migration'],
  'Pipeline Orchestration': ['Databricks Workflows at Vsquare', 'ADF at Cognizant'],
  'Data Quality': ['Cognizant — manual QA effort down 50%'],
  'Performance Tuning': ['Vsquare — pipeline execution time down up to 40%'],
  LLMs: ['Vsquare — LLM-based document extraction', 'Databricks Generative AI Engineer Associate'],
  RAG: ['Vsquare — RAG, embeddings & semantic search', 'Databricks Generative AI Engineer Associate'],
  'AI-Powered Document Intelligence': ['Vsquare — PDFs & images to Delta tables'],
  S3: ['Cognizant — AWS integrations', 'AWS Certified Cloud Practitioner'],
  Glue: ['Cognizant — AWS integrations'],
  Athena: ['Cognizant — AWS integrations'],
  Lambda: ['Cognizant — AWS integrations'],
  SQS: ['Cognizant — AWS integrations'],
  SNS: ['Cognizant — AWS integrations'],
  GitHub: ['Cognizant — monitoring & operational support'],
  Jira: ['Cognizant — monitoring & operational support'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

/**
 * The Journey: internship → Cognizant → Vsquare Systems, with education closing the series as the prequel.
 * Episode titles describe the work; numbers are the ones on the resume.
 */
export const seasons: Season[] = [
  {
    number: 1,
    title: 'Big Data Engineer & PySpark Intern',
    period: '2022',
    synopsis: 'Big Data & PySpark Intern at Cognizant, Kochi — where the data engineering foundation was built.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'First Contact with Big Data',
        description: 'Hands-on experience with Big Data technologies, building foundational data engineering knowledge.',
        tags: ['Big Data', 'Cognizant'],
        runtime: 'Mar 2022',
        palette: crimson,
      },
      {
        code: 'S01 E02',
        title: 'Learning PySpark',
        description: 'Hands-on PySpark practice through the internship — the skill every later season is built on.',
        tags: ['PySpark'],
        runtime: 'Jul 2022',
        palette: amber,
      },
    ],
  },
  {
    number: 2,
    title: 'Cognizant: Databricks, ADF & AWS',
    period: '2023 – 2025',
    synopsis: 'Data Engineer – Azure Databricks at Cognizant, Kochi — from AWS data pipelines to migrating Informatica ETL onto Azure Databricks.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'AWS Data Pipelines',
        description: 'The first engagement: data pipeline work on AWS with S3, Glue, Athena, Lambda, SQS and SNS, alongside early Databricks work.',
        tags: ['AWS', 'S3', 'Glue', 'Athena'],
        runtime: 'Jun 2023',
        palette: amber,
      },
      {
        code: 'S02 E02',
        title: 'Informatica to Azure Databricks',
        description: 'Migrated legacy Informatica ETL workflows to Azure Databricks using PySpark and Spark SQL.',
        tags: ['Azure Databricks', 'PySpark', 'Migration'],
        runtime: 'Major project',
        palette: ocean,
      },
      {
        code: 'S02 E03',
        title: 'Orchestration with ADF',
        description: 'ADF pipelines for full and incremental loads, with linked services and data movement across Azure File Share, ADLS Gen2 and Azure SQL.',
        tags: ['ADF', 'ADLS Gen2', 'Azure SQL'],
        runtime: 'Full + incremental',
        palette: jade,
      },
      {
        code: 'S02 E04',
        title: '50% Less Manual QA',
        description: 'Automated data validation and reconciliation with Python and SQL, plus Delta Lake partitioning, Z-Ordering and schema evolution.',
        tags: ['Data Quality', 'Delta Lake', 'Z-Ordering'],
        runtime: '50% less QA',
        palette: crimson,
      },
    ],
  },
  {
    number: 3,
    title: 'Vsquare Systems: Toward AI Data Engineer',
    period: '2025 – Present',
    synopsis: 'Data Engineer – Databricks at Vsquare Systems — end-to-end pipeline ownership, Databricks Professional certification and the move into Generative AI.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'Lakehouse Modernization',
        description: 'ETL/ELT pipelines on Azure Databricks that take on-premises SQL Server data through Bronze, Silver and Gold layers and on to Snowflake.',
        tags: ['Lakehouse', 'Medallion', 'Snowflake'],
        runtime: 'Oct 2025',
        palette: jade,
      },
      {
        code: 'S03 E02',
        title: 'Databricks Professional',
        description: 'Earned the Databricks Certified Data Engineer Professional certification.',
        tags: ['Databricks', 'Certified'],
        runtime: 'Nov 2025',
        palette: crimson,
      },
      {
        code: 'S03 E03',
        title: 'End-to-End Ownership',
        description: 'Pipelines taken from development through testing and deployment; tuning with partitioning, efficient joins and caching cut execution time by up to 40%.',
        tags: ['PySpark', 'Performance Tuning', 'Workflows'],
        runtime: 'Up to 40% faster',
        palette: ocean,
      },
      {
        code: 'S03 E04',
        title: 'AI Data Engineer',
        description: 'LLM-based document extraction into Delta tables, RAG exploration, and Databricks Genie over Gold-layer data for the Scientific Review Copilot.',
        tags: ['Generative AI', 'Genie', 'RAG'],
        runtime: 'Now streaming',
        palette: violet,
      },
    ],
  },
  {
    number: 4,
    title: 'The Prequel',
    period: '2017 – 2022',
    synopsis: 'Where it began — mathematics first, then computer applications.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'Computer Applications',
        description: 'Master of Computer Applications at Mar Athanasius College of Engineering, Kothamangalam.',
        tags: ['MCA'],
        runtime: '2020 – 2022',
        palette: violet,
      },
      {
        code: 'S04 E02',
        title: 'Mathematics',
        description: 'B.Sc. Mathematics at Christ College, Irinjalakuda.',
        tags: ['B.Sc.', 'Mathematics'],
        runtime: '2017 – 2020',
        palette: amber,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Home platform', title: 'Azure Databricks', detail: 'PySpark • Spark SQL • Delta Lake', palette: ocean },
  { label: 'Top credential', title: 'Databricks Professional', detail: 'Certified Data Engineer Professional', palette: crimson },
  { label: 'The AI arc', title: 'Generative AI', detail: 'LLM extraction • RAG • Databricks GenAI certified', palette: violet },
  { label: 'Expertise', title: 'Fabric Data Engineer Associate', detail: 'Fabric DP-700', palette: jade },
  { label: 'Speed', title: '40% Faster', detail: 'Pipeline execution time at Vsquare', palette: amber },
  { label: 'Quality', title: '50% Less QA', detail: 'Automated validation at Cognizant', palette: crimson },
  { label: 'The big migration', title: 'Informatica → Databricks', detail: 'Legacy ETL modernized on Azure', palette: ocean },
  { label: 'In the field', title: '~4 Years', detail: 'Azure data engineering', palette: amber },
  { label: 'Language of choice', title: 'Python', detail: 'HackerRank Gold Badge ★★★★★', palette: violet },
  { label: 'Cross-cloud', title: 'AWS', detail: 'Cloud Practitioner • S3, Glue, Athena, Lambda', palette: jade },
];

/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Role',
    title: 'AI Data Engineer',
    lines: ['Vsquare Systems · since Oct 2025', 'Previously Cognizant, Kochi · 2023 – 2025'],
    chips: ['~4 years'],
  },
  {
    kicker: 'Stack',
    title: 'Databricks first.',
    lines: ['PySpark · Spark SQL · Python · SQL · Delta Lake', 'Azure Data Factory · ADLS Gen2 · Azure SQL · Microsoft Fabric'],
    chips: ['Databricks', 'PySpark', 'SQL', 'ADF', 'Fabric', 'Delta Lake'],
  },
  {
    kicker: 'The work',
    title: 'Data in motion',
    lines: ['Informatica ETL migrated to Azure Databricks', 'Bronze → Silver → Gold lakehouse layers', 'Pipelines up to 40% faster · manual QA down 50%'],
  },
  {
    kicker: 'Generative AI',
    title: 'AI on the lakehouse',
    lines: ['LLM-based document extraction into Delta tables', 'RAG, embeddings and semantic search on Databricks'],
    chips: ['LLMs', 'RAG', 'Document Intelligence'],
  },
  {
    kicker: 'Certified',
    title: '5 Certifications',
    lines: ['Databricks Data Engineer Professional & Associate', 'Databricks Generative AI Engineer Associate', 'Microsoft Fabric DP-700 · AWS Cloud Practitioner'],
  },
];

export type ProfileId = 'joyson' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'joyson',
    name: 'Joyson Peter',
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, certifications & skills first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Engineer',
    blurb: 'Projects & stack first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Explorer',
    blurb: 'The story arc & highlights first',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Role & background', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'My Work', meta: `${projects.length} Originals • Cognizant → Vsquare`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'Top 10 highlights', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Moments', card: 'My Achievements', meta: `${achievements.length} Moments • ${certifications.length} Certifications`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download', palette: violet },
};
