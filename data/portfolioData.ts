export interface ProjectItem {
  id: string;
  title: string;
  category: "AI/ML" | "AI/ML & GenAI" | "Frontend" | "Full Stack";
  problemStatement: string;
  whatIBuilt: string;
  technologies: string[];
  keyFeatures: string[];
  githubUrl: string;
  liveUrl: string;
  badge: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
  description: string;
}

// Central content source; adding a project also requires matching metadata in lib/projects.ts and assets in public/projects/.
export const PORTFOLIO_DATA = {
  personal: {
    name: "Himanshu Kumar",
    email: "himanshukx64@gmail.com",
    github: "https://github.com/nahilist",
    linkedin: "https://linkedin.com/in/himanshux64",
  },

  about: {
    degree: "B.Tech in Artificial Intelligence & Machine Learning (AI & ML)",
    college: "Sanskriti University, Mathura, India",
    bio: [
      "I'm an AI & ML student and Frontend Developer focused on building intelligent solutions and clean, modern web experiences.",
      "I enjoy turning ideas into real-world products through AI, engineering, and frontend development.",
    ],
  },

  skills: [
    {
      title: "AI / Machine Learning",
      skills: ["Python", "TensorFlow", "PyTorch", "Scikit-learn"],
      description:
        "Developing predictive algorithms, computer vision pipelines, statistical modeling, and deep neural networks.",
    },
    {
      title: "Generative AI",
      skills: ["LLM", "RAG", "AI Agents", "LangChain"],
      description:
        "Building context-aware retrieval engines, vector search pipelines, autonomous agentic workflows, and prompt engineering.",
    },
    {
      title: "Frontend Engineering",
      skills: ["HTML5", "CSS3", "JavaScript", "React", "Next.js", "Tailwind CSS"],
      description:
        "Crafting pixel-perfect, accessible, and responsive user interfaces with server-side rendering and smooth physics animations.",
    },
    {
      title: "Backend Development",
      skills: ["Django", "FastAPI"],
      description:
        "Designing high-throughput asynchronous REST APIs, microservices, authentication systems, and model-serving backends.",
    },
    {
      title: "Developer Tools",
      skills: ["Git", "GitHub", "Docker", "Jupyter", "Google Colab"],
      description:
        "Version control workflows, reproducible containerized environments, and interactive exploratory data analysis.",
    },
    {
      title: "Databases & Storage",
      skills: ["MongoDB", "SQLite", "Supabase"],
      description:
        "Designing relational schemas, document-based stores, vector embeddings databases, and real-time backend synchronization.",
    },
  ] as SkillCategory[],

  projects: [
    {
      id: "learnnova-ai",
      title: "Learnnova AI",
      category: "AI/ML & GenAI",
      badge: "AI Learning Tutor",
      problemStatement:
        "Students spend hours sifting through dense PDFs, long YouTube lectures, and slide decks without an interactive way to query concepts or test comprehension in context.",
      whatIBuilt:
        "An AI tutor platform that turns PDFs, YouTube videos, slides, and recorded lectures into structured summaries, interactive context-aware chat, flashcards, and personalized quizzes.",
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "LLM"],
      keyFeatures: [
        "Multi-format ingestion for PDFs, YouTube videos, slides, and recorded lectures",
        "Interactive AI tutor chat with context-grounded answers and references",
        "Automated lecture summaries, chapter breakdowns, and interactive transcripts",
        "Personalized quizzes, flashcards, and exam preparation workflows",
      ],
      githubUrl: "https://github.com/nahilist",
      liveUrl: "https://learnnova-taupe.vercel.app/",
    },
    {
      id: "atlas-invisible-systems",
      title: "ATLAS — The Invisible Systems",
      category: "Full Stack",
      badge: "Distributed Architecture",
      problemStatement:
        "Monitoring complex multi-tier asynchronous automated systems in enterprise environments is often fragmented across disjointed logging consoles.",
      whatIBuilt:
        "A centralized systems visualization and telemetry platform simulating and monitoring distributed microservices, message queues, and health statuses.",
      technologies: ["Next.js", "FastAPI", "Python", "Supabase", "Tailwind CSS"],
      keyFeatures: [
        "Real-time pipeline health telemetry with live status streaming",
        "Interactive node-graph topology visualization",
        "Automated anomaly detection triggering diagnostic alerts",
        "Role-based access control with secure Supabase authentication",
      ],
      githubUrl: "https://github.com/nahilist/atlas-systems",
      liveUrl: "https://atlas-invisible-systems.vercel.app/?system=INTERNET&view=OVERVIEW&camera=OVERVIEW",
    },
    {
      id: "digit-classifier",
      title: "Handwritten Digit Classifier",
      category: "AI/ML & GenAI",
      badge: "SVHN Computer Vision",
      problemStatement:
        "Deploying deep convolutional neural networks into low-latency, interactive web browsers requires model quantization and responsive inference pipelines.",
      whatIBuilt:
        "An interactive end-to-end computer vision application that classifies drawn and SVHN digits in real-time, displaying live class confidence probabilities and feature maps.",
      technologies: ["PyTorch", "Python", "TensorFlow", "OpenCV", "Streamlit"],
      keyFeatures: [
        "Deep CNN trained on SVHN/MNIST with high validation accuracy",
        "Smooth drawing canvas with automatic centering and bounding-box normalization",
        "Real-time probability distribution chart for all 10 digits",
        "Layer activation visualization showing model focus areas",
      ],
      githubUrl: "https://github.com/nahilist/digit-classifier",
      liveUrl: "https://handwritten-digit-svhn-32x32.streamlit.app/",
    },
    {
      id: "western-philosophy",
      title: "Western Philosophy",
      category: "Frontend",
      badge: "Interactive Philosophy Archive",
      problemStatement:
        "Classical philosophy is often locked inside dense academic texts without clear entry points, historical connections, or accessible bilingual explanations.",
      whatIBuilt:
        "An interactive Western philosophy archive exploring 14 thinkers across 2,500 years through 5-minute plain-English guides, a draggable Cosmic Matrix mind map, bilingual EN/हिंदी support, and Day/Night reading modes.",
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      keyFeatures: [
        "14 thinker dossiers spanning Classical Antiquity through 20th-century philosophy",
        "Interactive Cosmic Matrix mind map to drag nodes and trace idea connections",
        "Bilingual English and Hindi switcher with Day/Night reading themes",
        "Ambient audio mode and structured 5-minute primary-text reading guides",
      ],
      githubUrl: "https://github.com/nahilist",
      liveUrl: "https://western-philosophy.vercel.app/",
    },
    {
      id: "smart-ewaste-repairability",
      title: "Smart E-Waste Repairability",
      category: "AI/ML & GenAI",
      badge: "Sustainability AI",
      problemStatement:
        "Over 50 million tons of e-waste are discarded annually because consumers lack transparent information regarding repair costs, modularity, and part availability.",
      whatIBuilt:
        "A machine learning diagnostic and scoring web system that calculates a repairability index for consumer electronics and provides step-by-step disassembly guides.",
      technologies: ["Python", "Scikit-learn", "Pandas", "Django", "Streamlit"],
      keyFeatures: [
        "Predictive repairability score calculated via Random Forest regression",
        "Component breakdown checklist with cost-benefit analysis",
        "Searchable database of certified local e-waste recycling hubs",
        "Environmental impact calculator measuring carbon offset",
      ],
      githubUrl: "https://github.com/nahilist/ewaste-repairability",
      liveUrl: "https://e-waste-predictor-100x.streamlit.app/",
    },
    {
      id: "target-groww",
      title: "Target Groww",
      category: "Frontend",
      badge: "FinTech Dashboard",
      problemStatement:
        "Modern retail investors need high-speed, uncluttered financial dashboards to track portfolio allocations, SIP growth, and stock metrics in real-time.",
      whatIBuilt:
        "A responsive financial investment analytics dashboard mimicking premier FinTech platforms with real-time stock simulation, CAGR calculators, and interactive charts.",
      technologies: ["React", "Next.js", "Tailwind CSS", "JavaScript", "Chart.js"],
      keyFeatures: [
        "Interactive SIP & Lumpsum compound interest growth projection calculator",
        "Dynamic asset allocation donut chart with rebalancing indicators",
        "Dark/Light high-contrast financial theme optimized for night trading",
        "Zero-latency client-side caching for instant metric recalculations",
      ],
      githubUrl: "https://github.com/nahilist/target-groww",
      liveUrl: "https://target-groww.vercel.app",
    },
    {
      id: "geoverse",
      title: "Geoverse Trade Ventures",
      category: "Frontend",
      badge: "Industrial Trade & Logistics",
      problemStatement:
        "Industrial manufacturing powerhouses and energy plants require transparent, reliable bulk coal procurement and multimodal logistics without delivery bottlenecks.",
      whatIBuilt:
        "A premier corporate web platform and procurement portal for industrial coal supply and multimodal logistics across India, featuring grade specs and inquiry workflows.",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Turbopack"],
      keyFeatures: [
        "Interactive coal product specification explorer & grade comparison",
        "Multimodal supply chain logistics tracking & inquiry pipeline",
        "Responsive luxury corporate UI with fluid micro-interactions",
        "Sub-second TTFB with high-speed Turbopack build optimization",
      ],
      githubUrl: "https://github.com/nahilist",
      liveUrl: "https://www.geoverse.in/",
    },
  ] as ProjectItem[],

  experienceEducation: [
    {
      type: "education",
      period: "2022 — 2026",
      title: "B.Tech in Artificial Intelligence & Machine Learning",
      organization: "Engineering & Technology Institute",
      grade: "Final Year",
      description:
        "Focused coursework in Deep Learning, Natural Language Processing, Data Structures & Algorithms, Computer Vision, Operating Systems, and Distributed Computing.",
    },
    {
      type: "experience",
      period: "2023 — Present",
      title: "Independent AI/ML & Full-Stack Developer",
      organization: "Open Source & Autonomous Projects",
      grade: "25+ Repositories",
      description:
        "Built production-ready Generative AI systems, RAG document pipelines, deep learning models, and modern Next.js client web applications.",
    },
    {
      type: "experience",
      period: "2024",
      title: "Lead Frontend & ML Contributor",
      organization: "University AI Hackathon Team",
      grade: "Finalist Rank",
      description:
        "Spearheaded UI/UX architecture and integrated FastAPI backend inference pipelines into responsive client interfaces under 36-hour sprint constraints.",
    },
  ],

};
