import { PORTFOLIO_DATA, type ProjectItem } from "@/data/portfolioData";

type ProjectOverrides = {
  image: {
    basePath: string;
    src: string;
    width: number;
    height: number;
    alt: string;
    caption: string;
  };
  hasCaseStudy: boolean;
  liveStatus: "live" | "sleeping" | "unavailable";
  verifiedLiveUrl?: string;
  verifiedRepoUrl?: string;
  liveNote?: string;
};

// Every id in PORTFOLIO_DATA.projects must have an entry here or ResponsivePicture basePath breaks at runtime.
const projectMeta: Record<string, ProjectOverrides> = {
  "learnnova-ai": {
    image: {
      basePath: "/projects/learnnova-ai",
      src: "/projects/learnnova-ai-1200w.webp",
      width: 1200,
      height: 900,
      alt: "Learnnova AI tutor interface on desktop and mobile showing AI-powered notes, interactive chats, and quizzes",
      caption: "The Learnnova AI tutor platform across desktop and mobile.",
    },
    hasCaseStudy: true,
    liveStatus: "live",
    verifiedLiveUrl: "https://learnnova-taupe.vercel.app/",
  },
  "atlas-invisible-systems": {
    image: {
      basePath: "/projects/atlas-invisible-systems",
      src: "/projects/atlas-invisible-systems-1200w.webp",
      width: 1200,
      height: 900,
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
      basePath: "/projects/digit-classifier",
      src: "/projects/digit-classifier-1200w.webp",
      width: 1200,
      height: 900,
      alt: "Handwritten Digit Classifier canvas, SVHN prediction confidence, and CNN feature maps",
      caption: "The digit input and model-prediction interface.",
    },
    hasCaseStudy: true,
    liveStatus: "sleeping",
    verifiedLiveUrl: "https://handwritten-digit-svhn-32x32.streamlit.app/",
    verifiedRepoUrl: "https://github.com/nahilist/handwritten-digit-svhn",
    liveNote: "Hosted on Streamlit Community Cloud; may require waking up after inactivity.",
  },
  "western-philosophy": {
    image: {
      basePath: "/projects/western-philosophy",
      src: "/projects/western-philosophy-1200w.webp",
      width: 1200,
      height: 888,
      alt: "Western Philosophy archive interface on laptop and mobile featuring René Descartes, Night/Day toggle, and bilingual EN/Hindi controls",
      caption: "The Western Philosophy interactive archive across desktop and mobile.",
    },
    hasCaseStudy: true,
    liveStatus: "live",
    verifiedLiveUrl: "https://western-philosophy.vercel.app/",
  },
  "smart-ewaste-repairability": {
    image: {
      basePath: "/projects/smart-ewaste-repairability",
      src: "/projects/smart-ewaste-repairability-1200w.webp",
      width: 1200,
      height: 900,
      alt: "Smart E-Waste Repairability assessment dashboard showing repair score and disassembly guide",
      caption: "The repairability assessment and guidance interface.",
    },
    hasCaseStudy: true,
    liveStatus: "unavailable",
    liveNote: "Public live demo and repository links are not currently available.",
  },
  "target-groww": {
    image: {
      basePath: "/projects/target-groww",
      src: "/projects/target-groww-1200w.webp",
      width: 1200,
      height: 900,
      alt: "Target Groww Construction mobile website showcase featuring the headline Building India's Future, One Landmark at a Time",
      caption: "Mobile showcase for Target Groww Construction.",
    },
    hasCaseStudy: false,
    liveStatus: "live",
    verifiedLiveUrl: "https://target-groww.vercel.app",
  },
  geoverse: {
    image: {
      basePath: "/projects/geoverse",
      src: "/projects/geoverse-1200w.webp",
      width: 1200,
      height: 900,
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

// Only projects with hasCaseStudy: true generate static /projects/[slug] routes; others 404.
export const caseStudyProjects: PortfolioProject[] = projects.filter(
  (project) => project.hasCaseStudy,
);

export const getProject = (slug: string) =>
  projects.find((project) => project.id === slug);

export const getCaseStudyProject = (slug: string) =>
  caseStudyProjects.find((project) => project.id === slug);
