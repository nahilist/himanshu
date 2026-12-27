import { PORTFOLIO_DATA, type ProjectItem } from "@/data/portfolioData";

type ProjectOverrides = {
  image: { src: string; alt: string; caption: string };
  hasCaseStudy: boolean;
  liveStatus: "live" | "sleeping" | "unavailable";
  verifiedLiveUrl?: string;
  verifiedRepoUrl?: string;
  liveNote?: string;
};

const projectMeta: Record<string, ProjectOverrides> = {
  "learnnova-ai": {
    image: {
      src: "/projects/learnnova_ai.webp",
      alt: "Learnnova AI tutor interface on desktop and mobile showing AI-powered notes, interactive chats, and quizzes",
      caption: "The Learnnova AI tutor platform across desktop and mobile.",
    },
    hasCaseStudy: true,
    liveStatus: "live",
    verifiedLiveUrl: "https://learnnova-taupe.vercel.app/",
  },
  "atlas-invisible-systems": {
    image: {
      src: "/projects/atlas_systems.webp",
      alt: "ATLAS systems topology and live telemetry monitoring dashboard",
      caption: "The ATLAS systems visualisation dashboard.",
    },
    hasCaseStudy: true,
    liveStatus: "live",
    verifiedLiveUrl:
      "https://atlas-invisible-systems.vercel.app/?system=INTERNET&view=OVERVIEW&camera=OVERVIEW",
  },
  "digit-classifier": {
    image: {
      src: "/projects/digit_classifier.webp",
      alt: "Handwritten Digit Classifier canvas, SVHN prediction confidence, and CNN feature maps",
      caption: "The digit input and model-prediction interface.",
    },
    hasCaseStudy: true,
    liveStatus: "sleeping",
    verifiedLiveUrl: "https://handwritten-digit-svhn-32x32.streamlit.app/",
    verifiedRepoUrl: "https://github.com/nahilist/handwritten-digit-svhn",
    liveNote: "Hosted on Streamlit Community Cloud; may require waking up after inactivity.",
  },
  "ai-notes-summarizer": {
    image: {
      src: "/projects/ai_notes.webp",
      alt: "AI Notes Summarizer workspace showing document summaries, citations, and flashcards",
      caption: "The AI-assisted notes and summarisation workspace.",
    },
    hasCaseStudy: true,
    liveStatus: "unavailable",
    verifiedRepoUrl: "https://github.com/nahilist/ai-notes-summarizer",
    liveNote: "Live deployment URL is currently offline; source repository is publicly available.",
  },
  "smart-ewaste-repairability": {
    image: {
      src: "/projects/smart_ewaste.webp",
      alt: "Smart E-Waste Repairability assessment dashboard showing repair score and disassembly guide",
      caption: "The repairability assessment and guidance interface.",
    },
    hasCaseStudy: true,
    liveStatus: "unavailable",
    liveNote: "Public live demo and repository links are not currently available.",
  },
  "target-groww": {
    image: {
      src: "/projects/target_groww_v2.webp",
      alt: "Target Groww Construction mobile website showcase featuring the headline Building India's Future, One Landmark at a Time",
      caption: "Mobile showcase for Target Groww Construction.",
    },
    hasCaseStudy: false,
    liveStatus: "live",
    verifiedLiveUrl: "https://target-groww.vercel.app",
  },
  geoverse: {
    image: {
      src: "/projects/geoverse_v3.webp",
      alt: "Geoverse Trade Ventures industrial coal supply and multimodal logistics platform",
      caption: "The Geoverse industrial trade and logistics website.",
    },
    hasCaseStudy: true,
    liveStatus: "live",
    verifiedLiveUrl: "https://www.geoverse.in/",
  },
};

export type PortfolioProject = ProjectItem & ProjectOverrides;

export const projects: PortfolioProject[] = PORTFOLIO_DATA.projects.map((project) => ({
  ...project,
  ...projectMeta[project.id],
}));

export const caseStudyProjects: PortfolioProject[] = projects.filter(
  (project) => project.hasCaseStudy,
);

export const getProject = (slug: string) =>
  projects.find((project) => project.id === slug);

export const getCaseStudyProject = (slug: string) =>
  caseStudyProjects.find((project) => project.id === slug);
