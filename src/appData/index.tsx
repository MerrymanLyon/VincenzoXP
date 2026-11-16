import {
  App,
  GalleryImage,
  Tab,
  WorkContent,
  WorkFile,
  WorkType,
} from "@/types";
import error from "../../assets/dialog/error.png";
import info from "../../assets/dialog/info.png";
import warning from "../../assets/dialog/warning.png";
import help from "../../assets/dialog/help.png";
import cmd from "../../assets/cmd.png";
import mycomputer from "../../assets/mycomputer.png";
import gallery from "../../assets/folder_image.png";
import outlook from "../../assets/outlook.png";
import doc from "../../assets/doc.png";
import bin from "../../assets/recycling_bin.png";
import Education from "@/programs/Education";
import dsta from "../../assets/workaccordion/dsta.png";
import gdsc from "../../assets/workaccordion/gdsc.png";
import file from "../../assets/workaccordion/file.png";
import emptyfile from "../../assets/workaccordion/emptyfile.png";
import ee2026_1 from "../../assets/work/EE2026/ee2026_1.jpg";
import ee2026_2 from "../../assets/work/EE2026/ee2026_2.jpg";
import ee2026_3 from "../../assets/work/EE2026/ee2026_3.jpg";
import ee2026_4 from "../../assets/work/EE2026/ee2026_4.jpg";
import ee2026_5 from "../../assets/work/EE2026/ee2026_5.jpg";
import ee2026_6 from "../../assets/work/EE2026/ee2026_6.jpg";
import ee2026_7 from "../../assets/work/EE2026/ee2026_7.jpg";
import dsta_1 from "../../assets/work/dsta/1.png";
import dsta_2 from "../../assets/work/dsta/2.png";
import dsta_3 from "../../assets/work/dsta/3.png";
import dsta_4 from "../../assets/work/dsta/4.png";
import dsta_5 from "../../assets/work/dsta/5.png";
import dsta_6 from "../../assets/work/dsta/6.png";
import dsta_7 from "../../assets/work/dsta/7.png";
import dsta_8 from "../../assets/work/dsta/8.png";
import hfg_1 from "../../assets/work/hfg/1.png";
import hfg_2 from "../../assets/work/hfg/2.png";
import hfg_3 from "../../assets/work/hfg/3.png";
import hfg_5 from "../../assets/work/hfg/5.png";
import hfg_6 from "../../assets/work/hfg/6.png";
import hfg_7 from "../../assets/work/hfg/7.png";
import eg_1 from "../../assets/work/eg1311/1.jpg";
import eg_2 from "../../assets/work/eg1311/2.jpg";
import eg_3 from "../../assets/work/eg1311/3.jpg";
import eg_4 from "../../assets/work/eg1311/4.jpg";
import eg_5 from "../../assets/work/eg1311/5.jpg";
import eg_6 from "../../assets/work/eg1311/6.jpg";
import cg1 from "../../assets/work/cg1111/1.jpg";
import cg2 from "../../assets/work/cg1111/2.jpg";
import cg3 from "../../assets/work/cg1111/3.jpg";
import cg4 from "../../assets/work/cg1111/4.jpg";
import cg5 from "../../assets/work/cg1111/5.jpg";
import cg6 from "../../assets/work/cg1111/6.jpg";
import cg1_2 from "../../assets/work/cg2111/1.jpg";
import cg2_2 from "../../assets/work/cg2111/2.jpg";
import cg3_2 from "../../assets/work/cg2111/3.jpg";
import cg4_2 from "../../assets/work/cg2111/4.jpg";
import cg5_2 from "../../assets/work/cg2111/5.jpg";
import cg6_2 from "../../assets/work/cg2111/6.jpg";
import cs2113_1 from "../../assets/work/cs2113/1.png";
import cs2113_2 from "../../assets/work/cs2113/2.png";
import sc_1 from "../../assets/work/supercanvas/1.png";
import sc_2 from "../../assets/work/supercanvas/2.png";
import sc_3 from "../../assets/work/supercanvas/3.png";
import lul from "../../assets/work/lul.png";
import butterfly from "../../assets/butterfly.png";
import mr1 from "../../assets/mr1.jpg";
import mr2 from "../../assets/mr2.jpg";
import mrIcon from "../../assets/mr_icon.png";
import MS from "../../assets/work/MS.png";
import MS2 from "../../assets/work/MS2.png";
import ieIcon from "../../assets/ie.png";

export const TechIcon = {
  REACT:
    "https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB",
  NEXTJS:
    "https://img.shields.io/badge/next.js-%23000000.svg?style=for-the-badge&logo=next.js&logoColor=white",
  FIREBASE:
    "https://img.shields.io/badge/firebase-%23039BE5.svg?style=for-the-badge&logo=firebase",
  TYPESCRIPT:
    "https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white",
  FIGMA:
    "https://img.shields.io/badge/figma-%23F24E1E.svg?style=for-the-badge&logo=figma&logoColor=white",
  NODEJS:
    "https://img.shields.io/badge/node.js-%2343853D.svg?style=for-the-badge&logo=node.js&logoColor=white",
  GOOGLECLOUDFUNCTIONS:
    "https://img.shields.io/badge/gCloud_Functions-4285F4?style=for-the-badge&logo=google-cloud&logoColor=white",
  JAVA: "https://img.shields.io/badge/java-%23ED8B00.svg?style=for-the-badge&logo=java&logoColor=white",
  FLUTTER:
    "https://img.shields.io/badge/flutter-%2302569B.svg?style=for-the-badge&logo=flutter&logoColor=white",
  VERILOG:
    "https://img.shields.io/badge/Verilog-%23F7DF1E.svg?style=for-the-badge&logo=verilog&logoColor=rgb(142%2C0%2C39)",
  PYTHON:
    "https://img.shields.io/badge/python-%2314354C.svg?style=for-the-badge&logo=python&logoColor=white",
  C: "https://img.shields.io/badge/C-%2300599C.svg?style=for-the-badge&logo=c&logoColor=white",
  CPP: "https://img.shields.io/badge/C++-%2300599C.svg?style=for-the-badge&logo=c%2B%2B&ogoColor=white",
  ROS: "https://img.shields.io/badge/ROS-%23000000.svg?style=for-the-badge&logo=ros&logoColor=white",
  ARDUINO:
    "https://img.shields.io/badge/Arduino-00979D?style=for-the-badge&logo=arduino&logoColor=white",
  HTML: "https://img.shields.io/badge/HTML5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white",
  CSS: "https://img.shields.io/badge/CSS3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white",
  JAVASCRIPT:
    "https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E",
  RASPBERRYPI:
    "https://img.shields.io/badge/Raspberry%20Pi-C51A4A?style=for-the-badge&logo=Raspberry-Pi",
  REDUX:
    "https://img.shields.io/badge/redux-%23593d88.svg?style=for-the-badge&logo=redux&logoColor=white",
  MATERIALUI:
    "https://img.shields.io/badge/Material--UI-0081CB?style=for-the-badge&logo=material-ui&logoColor=white",
  AUTOCAD:
    "https://img.shields.io/badge/AutoCAD-0696D7?style=for-the-badge&logo=autodesk&logoColor=white",
  MBOT: "https://img.shields.io/badge/Makeblock-FF7F00?style=for-the-badge&logo=makeblock&logoColor=white",
  GOOGLECLOUD:
    "https://img.shields.io/badge/Google_Cloud-4285F4?style=for-the-badge&logo=google-cloud&logoColor=white",
  MONGODB:
    "https://img.shields.io/badge/MongoDB-%234ea94b.svg?style=for-the-badge&logo=mongodb&logoColor=white",
  TELEGRAM:
    "https://img.shields.io/badge/Telegram-2CA5E0?style=for-the-badge&logo=telegram&logoColor=white",
  VUEJS:
    "https://img.shields.io/badge/Vue.js-35495E?style=for-the-badge&logo=vue.js&logoColor=4FC08D",
  WEBPACK:
    "https://img.shields.io/badge/Webpack-8DD6F9?style=for-the-badge&logo=webpack&logoColor=white",
  SUPABASE:
    "https://img.shields.io/badge/Supabase-1E2E3B?style=for-the-badge&logo=supabase&logoColor=white",
  CHATGPT:
    "https://img.shields.io/badge/chatGPT-74aa9c?logo=openai&logoColor=white",
  CANVA:
    "https://img.shields.io/badge/canva-%2300C4CC.svg?style=for-the-badge&logo=canva&logoColor=white",
  ADOBE:
    "https://img.shields.io/badge/adobe%20creative%20cloud-%23DA1F26.svg?style=for-the-badge&logo=adobecreativecloud&logoColor=white",
  HUBSPOT:
    "https://img.shields.io/badge/hubspot-%23FF7A59.svg?style=for-the-badge&logo=hubspot&logoColor=white",
  SALESFORCE:
    "https://img.shields.io/badge/salesforce-%2300A1E0.svg?style=for-the-badge&logo=salesforce&logoColor=white",
  MAGNOLIA:
    "https://img.shields.io/badge/magnolia%20cms-%23D40000.svg?style=for-the-badge&logoColor=white",
  HOOTSUITE:
    "https://img.shields.io/badge/hootsuite-%23141414.svg?style=for-the-badge&logo=hootsuite&logoColor=white",
  MAILCHIMP:
    "https://img.shields.io/badge/mailchimp-%23FFE01B.svg?style=for-the-badge&logo=mailchimp&logoColor=black",
  NOTION:
    "https://img.shields.io/badge/notion-%23000000.svg?style=for-the-badge&logo=notion&logoColor=white",
  ASANA:
    "https://img.shields.io/badge/asana-%23273347.svg?style=for-the-badge&logo=asana&logoColor=white",
  B2X:
    "https://img.shields.io/badge/B2X%20e--commerce-%230B1D3A.svg?style=for-the-badge",
  GOOGLE_SUITE:
    "https://img.shields.io/badge/google%20workspace-%234285F4.svg?style=for-the-badge&logo=googleworkspace&logoColor=white",
  MICROSOFT_SUITE:
    "https://img.shields.io/badge/microsoft%20365-%23EA4300.svg?style=for-the-badge&logo=microsoft365&logoColor=white",
};

export const AppDirectory: Map<number, Tab> = new Map([
  [
    0,
    {
      id: 0,
      title: "Welcome To My Website - System Overview",
      message: "",
      Icon: help,
      isMinimized: false,
      zIndex: 0,
      program: App.WELCOME,
      prompt: false,
      backBtnActive: false,
    },
  ],
  [
    1,
    {
      id: 0,
      title: "Outlook Express",
      message: "",
      Icon: outlook,
      isMinimized: false,
      zIndex: 0,
      program: App.OUTLOOK,
      prompt: false,
      backBtnActive: false,
    },
  ],
  [
    2,
    {
      id: 0,
      title: "Previous experiences",
      message: "",
      Icon: cmd,
      isMinimized: false,
      zIndex: 0,
      program: App.MYWORK,
      prompt: false,
      backBtnActive: false,
    },
  ],
  [
    3,
    {
      id: 0,
      title: "Recycling Bin",
      message: "",
      Icon: bin,
      isMinimized: false,
      zIndex: 0,
      program: App.RECYCLING_BIN,
      prompt: false,
      backBtnActive: false,
    },
  ],
  [
    4,
    {
      id: 0,
      title: "My Photography Collection",
      message: "",
      Icon: gallery,
      isMinimized: false,
      zIndex: 0,
      program: App.MYGALLERY,
      prompt: false,
      backBtnActive: false,
    },
  ],
  [
    5,
    {
      id: 0,
      title: "Error",
      message: "",
      Icon: error,
      isMinimized: false,
      zIndex: 0,
      program: App.ERROR,
      prompt: true,
      backBtnActive: false,
    },
  ],
  [
    6,
    {
      id: 0,
      title: "Warning",
      message: "",
      Icon: warning,
      isMinimized: false,
      zIndex: 0,
      program: App.WARNING,
      prompt: true,
      backBtnActive: false,
    },
  ],
  [
    7,
    {
      id: 0,
      title: "Info",
      message: "",
      Icon: info,
      isMinimized: false,
      zIndex: 0,
      program: App.INFO,
      prompt: true,
      backBtnActive: false,
    },
  ],
  [
    8,
    {
      id: 0,
      title: "Help",
      message: "",
      Icon: help,
      isMinimized: false,
      zIndex: 0,
      program: App.HELP,
      prompt: true,
      backBtnActive: false,
    },
  ],
  [
    9,
    {
      id: 0,
      title: "Internet Explorer",
      message: "",
      Icon: ieIcon,
      isMinimized: false,
      zIndex: 0,
      program: App.INTERNET_EXPLORER,
      prompt: false,
      backBtnActive: false,
    },
  ],
  [
    10,
    {
      id: 0,
      title: "Education - Microsoft Word",
      message: "",
      Icon: doc,
      isMinimized: false,
      zIndex: 0,
      program: App.EDUCATION,
      prompt: false,
      backBtnActive: false,
    },
  ],
  [
    11,
    {
      id: 0,
      title: "Why XP? - System & Brand Overview",
      message: "",
      Icon: mycomputer,
      isMinimized: false,
      zIndex: 0,
      program: App.WHY_XP,
      prompt: false,
      backBtnActive: false,
    },
  ],
]);

export const WorkAccordionTitles = [
  WorkType.HACKATHON,
  WorkType.PERSONAL,
  WorkType.SCHOOL,
];

export const GalleryAccordionTitles = ["Details"];

export const WorkData = [
  {
    id: 101,
    title: "Exein Photon Launch & RSA Conference 2026 - Global GTM Strategy",
    date: "Exein Project",
    gitURL: "",
    techstack: [
      TechIcon.NOTION,
      TechIcon.ASANA,
      TechIcon.HUBSPOT,
      TechIcon.FIGMA,
      TechIcon.GOOGLE_SUITE,
    ],
    gallery: [
      { src: "/IMG_0585.png", height: 800, width: 1200 },
      { src: "/IMG_0628.jpeg", height: 800, width: 1200 },
      { src: "/IMG_0626.jpeg", height: 800, width: 1200 },
      { src: "/IMG_0625.jpeg", height: 800, width: 1200 },
      { src: "/IMG_0587.png", height: 800, width: 1200 },
      { src: "/IMG_0589.png", height: 800, width: 1200 },
    ],
    overview: `Spearheaded the global Go-To-Market strategy for Photon, Exein's preemptive runtime security agent designed to safeguard Linux devices directly at the kernel level. Leading up to RSA Conference 2026 in California, I orchestrated an integrated campaign translating complex kernel-level technology, Physical AI, and agentic risk into actionable value propositions across digital and physical funnels.

The execution encompassed building the end-to-end messaging narrative, directing international creative agencies, and managing brand activation at RSA. This launch was part of an intensive global roadshow spanning three continents in a single month, reinforcing Exein's position in decentralized embedded security.`,
  },
  {
    id: 103,
    title: "Exein Series C & C1 Funding Announcements (€170M Raised) - Brand Positioning",
    date: "Exein Project",
    gitURL: "",
    techstack: [
      TechIcon.NOTION,
      TechIcon.ASANA,
      TechIcon.HUBSPOT,
      TechIcon.FIGMA,
      TechIcon.GOOGLE_SUITE,
    ],
    gallery: [
      { src: "/IMG_0621.jpeg", height: 800, width: 1200 },
      { src: "/IMG_0623.jpeg", height: 800, width: 1200 },
    ],
    overview: `Led the creative direction, institutional communication strategy, and digital rollout for Exein's consecutive Series C and Series C1 funding announcements, totaling €170M raised from global investors including Blue Cloud Ventures, HV Capital, and J.P. Morgan.

To achieve maximum global impact across international markets, I orchestrated an extensive cross-functional coordination effort—aligning marketing with executive leadership, legal, product, and regional operations—ensuring absolute messaging accuracy across every corporate touchpoint. 

I directed the narrative positioning, shaping internal and external digital collaterals, executive thought leadership messaging, and coordinating international creative agencies. The strategy evolved Exein's brand perception from a European leader in embedded cybersecurity into a dominant global player expanding into North America and Asia-Pacific (APAC). 

This milestone campaign supported Exein's corporate growth past 2 billion protected devices globally, communicating key market drivers like 5x YoY revenue growth, M&A programs, and regulatory readiness for the EU Cyber Resilience Act and US Cyber Trust Mark.`,
  },
  {
    id: 104,
    title: "Exein APAC HQ Opening & CRA Summits (Taipei) - Brand Activation",
    date: "Exein Project",
    gitURL: "",
    techstack: [
      TechIcon.NOTION,
      TechIcon.ASANA,
      TechIcon.FIGMA,
      TechIcon.HUBSPOT,
      TechIcon.GOOGLE_SUITE,
    ],
    gallery: [
      { src: "/IMG_0666.jpeg", height: 800, width: 1200 },
      { src: "/IMG_0668.jpeg", height: 800, width: 1200 },
      { src: "/IMG_0667.jpeg", height: 800, width: 1200 },
    ],
    overview: `Directed the integrated Go-To-Market strategy, brand identity implementation, and event execution for Exein’s official expansion into Asia-Pacific, encompassing the Grand Opening of the APAC Headquarters in Taipei and two strategic CRA Summits in Taipei and Hsinchu. Serving as the central operational bridge between executive leadership, product teams, and local Taiwanese agencies, I supervised all vendor workflows, cultural adaptations, and physical brand activations across both locations.

My scope covered the end-to-end visual identity application—from executive venue staging to product marketing collaterals—ensuring flawless brand consistency. Additionally, I curated the event agenda, managed localized technical leave-behinds for over 150 C-level tech executives, and developed dedicated landing page architectures to drive engagement ahead of regional trade shows like Cybersec and Computex.`,
  },
  {
    id: 102,
    title: "Enel, Enel X & Enel X Way - Global Brand & Communication Strategy",
    date: "Mashfrog Group Project",
    gitURL: "",
    techstack: [
      TechIcon.MICROSOFT_SUITE,
      TechIcon.ADOBE,
      TechIcon.HTML,
      TechIcon.SALESFORCE,
      TechIcon.HOOTSUITE,
      TechIcon.CANVA,
    ],
    gallery: [
      { src: "/IMG_0613.jpeg", height: 800, width: 1200 },
      { src: "/IMG_0612.jpeg", height: 800, width: 1200 },
      { src: "/IMG_0615.jpeg", height: 800, width: 1200 },
    ],
    overview: `Embedded as a Strategic Communication Consultant alongside Enel's Global Content Strategy team, I managed communication strategies across Enel Group, Enel X, and Enel X Way. 

The scope encompassed institutional communication data analysis, multi-channel editorial planning across group brands, and leading the international market launch of Enel X Way across European and American markets. I drove digital and multimedia content strategies positioning both commodity and non-commodity offerings, bridging high-level corporate narratives with localized GTM execution across B2B, B2C, and B2G segments. Additionally, I managed strategic global partnership communications, including high-visibility platforms such as Enel's motorsport activations.`,
  },
  {
    id: 1,
    title: "Goodi - E-Commerce Brand Launch & Growth",
    date: "B2X Project",
    gitURL: "",
    techstack: [
      TechIcon.HOOTSUITE,
      TechIcon.MICROSOFT_SUITE,
      TechIcon.ADOBE,
      TechIcon.B2X,
    ],
    gallery: [
      { src: "/image.png", height: 800, width: 1200 },
      { src: "/IMG_0570.png", height: 800, width: 1200 },
      { src: "/IMG_0568.png", height: 800, width: 1200 },
      { src: "/IMG_0566.png", height: 800, width: 1200 },
    ],
    overview: `GTM Strategy & Brand Positioning for Goodi's direct-to-consumer e-commerce expansion. Built like a well-composed bowl, each channel and content type served a precise role—from organic engagement to a paid media layer—to nourish the community and establish a fresh, distinctive tone of voice.`,
  },
  {
    id: 2,
    title: "Bulgari Hotels & Resorts - Digital Luxury Experience",
    date: "B2X Project",
    gitURL: "",
    techstack: [
      TechIcon.MICROSOFT_SUITE,
      TechIcon.ADOBE,
      TechIcon.MAGNOLIA,
    ],
    gallery: [
      { src: "/IMG_0581.png", height: 800, width: 1200 },
      { src: "/IMG_0579.png", height: 800, width: 1200 },
      { src: "/IMG_0577.png", height: 800, width: 1200 },
      { src: "/IMG_0574.png", height: 800, width: 1200 },
    ],
    overview: `High-end brand alignment and luxury digital positioning for Bulgari Hotels & Resorts. Translated Bulgari's iconic heritage into a modular, immersive digital experience that balances global brand consistency with the unique local soul of each luxury property.`,
  },
  {
    id: 3,
    title: "Alia Servizi Ambientali - Digital Transformation & Corporate Campaign",
    date: "Mashfrog Group Project",
    gitURL: "",
    techstack: [
      TechIcon.MICROSOFT_SUITE,
      TechIcon.ADOBE,
    ],
    gallery: [
      { src: "/IMG_0555.png", height: 800, width: 1200 },
      { src: "/IMG_0553.png", height: 800, width: 1200 },
      { src: "/IMG_0551.png", height: 800, width: 1200 },
      { src: "/IMG_0549.png", height: 800, width: 1200 },
    ],
    overview: `Enterprise communication and digital positioning strategy for Alia Servizi Ambientali. Used provocative messaging and a split-screen visual concept to flip public perception around waste recycling, turning a highly technical brief into a memorable, high-impact campaign.`,
  },
  {
    id: 4,
    title: "Audio Visual System BASYS3 FPGA",
    date: "Oct - Nov 2022",
    gitURL: "https://github.com/firwer/EE2026-FPGA-Project",
    techstack: [TechIcon.VERILOG, TechIcon.PYTHON],
    gallery: [
      ee2026_5,
      ee2026_1,
      ee2026_2,
      ee2026_3,
      ee2026_4,
      ee2026_6,
      ee2026_7,
    ],
    overview: `In my EE2026 Digital Design Class, my partner and I collaborated on an Audio Visual System project that encompassed both individual and team components.`,
  },
  {
    id: 5,
    title: "MagnusStock - Java-Based CLI Inventory Management System",
    date: "Feb 2023",
    gitURL: "https://github.com/firwer/tp",
    techstack: [TechIcon.JAVA],
    gallery: [cs2113_1, cs2113_2],
    overview: `As part of a collaborative course project, we have developed a Java-based CLI inventory management system.`,
  },
  {
    id: 6,
    title: "CG2111A - Alex Search & Rescue Lidar Robot Project",
    date: "Feb 2023",
    gitURL: "https://github.com/firwer/CG2111A-Alex-Lidar-Project",
    techstack: [
      TechIcon.CPP,
      TechIcon.ROS,
      TechIcon.ARDUINO,
      TechIcon.RASPBERRYPI,
    ],
    gallery: [cg1_2, cg2_2, cg3_2, cg4_2, cg5_2, cg6_2],
    overview: `We created a robot, named Alex, that is intended to be a “search and rescue” robot.`,
  },
  {
    id: 7,
    title: "CG1111A - mBot Vehicle Maze Navigator",
    date: "Aug - Nov 2021",
    gitURL: "",
    techstack: [TechIcon.CPP, TechIcon.MBOT],
    gallery: [cg6, cg1, cg2, cg3, cg4, cg5],
    overview: `Our team and I built an mBot vehicle that is able to navigate through a maze.`,
  },
  {
    id: 8,
    title: "EG1311",
    date: "Aug - Nov 2021",
    gitURL: "",
    techstack: [TechIcon.CPP, TechIcon.AUTOCAD],
    gallery: [eg_1, eg_2, eg_3, eg_4, eg_5, eg_6],
    overview: `My team and I built a robot vehicle powered using Arduino and 4 DC motors.`,
  },

  {
    id: 9,
    title: "GDSC Hack4Good 2023 - InclusionLab Web Platform",
    date: "Feb 2023",
    gitURL: "https://github.com/firwer/h4g-hackathon",
    techstack: [
      TechIcon.NODEJS,
      TechIcon.NEXTJS,
      TechIcon.GOOGLECLOUDFUNCTIONS,
      TechIcon.FIREBASE,
      TechIcon.TYPESCRIPT,
      TechIcon.FIGMA,
      TechIcon.CSS,
      TechIcon.JAVASCRIPT,
      TechIcon.HTML,
    ],
    gallery: [hfg_7, hfg_1, hfg_2, hfg_3, hfg_5, hfg_6],
    overview: `InclusionLab aims to help companies to improve the accessibility of their websites.`,
  },
  {
    id: 10,
    title: "DSTA CodeEXP Hackathon 2022 - My Army Pal",
    date: "Jun 2022",
    gitURL: "https://github.com/firwer/dstahackathon",
    techstack: [TechIcon.FLUTTER, TechIcon.FIREBASE],
    gallery: [dsta_7, dsta_1, dsta_2, dsta_3, dsta_4, dsta_5, dsta_6, dsta_8],
    overview: `MyArmyPal serves to be an all in one service for our service men.`,
  },
  {
    id: 11,
    title: "GDSC Mercy Relief CMS Portal",
    date: "Sept 2022 - June 2023",
    gitURL: "",
    techstack: [
      TechIcon.NEXTJS,
      TechIcon.TYPESCRIPT,
      TechIcon.MONGODB,
      TechIcon.MATERIALUI,
      TechIcon.CSS,
    ],
    gallery: [mr1, mr2],
    overview: `I have worked as a frontend software developer for Google's Developer Student Club.`,
  },
  {
    id: 12,
    title: "Super Canvas Chrome Extension",
    date: "Apr 2023 - Jul 2023",
    gitURL: "https://github.com/firwer/supercanvas",
    techstack: [
      TechIcon.TYPESCRIPT,
      TechIcon.WEBPACK,
      TechIcon.MATERIALUI,
      TechIcon.CSS,
    ],
    gallery: [sc_1, sc_2, sc_3],
    overview: `Super Canvas is a Chrome Extension with over 200 active users.`,
  },
  {
    id: 13,
    title: "InternWiz - Startup Internship Portal (WIP)",
    date: "May 2023 - Present",
    gitURL: "https://github.com/firwer/internwiz",
    techstack: [
      TechIcon.NEXTJS,
      TechIcon.TYPESCRIPT,
      TechIcon.SUPABASE,
      TechIcon.CHATGPT,
    ],
    gallery: [],
    overview: `InternWiz is a carefully curated platform that offers a seamless experience.`,
  },
] as WorkContent[];

export const WorkAccordionContent = [
  {
    id: 101,
    type: WorkType.HACKATHON,
    icon: emptyfile,
    title: "Photon Launch & RSA 2026",
    content: WorkData[WorkData.findIndex((x) => x.id === 101)],
  },
  {
    id: 103,
    type: WorkType.HACKATHON,
    icon: emptyfile,
    title: "Exein Series C/C1 Funding",
    content: WorkData[WorkData.findIndex((x) => x.id === 103)],
  },
  {
    id: 104,
    type: WorkType.HACKATHON,
    icon: emptyfile,
    title: "APAC HQ Opening & CRA Summits",
    content: WorkData[WorkData.findIndex((x) => x.id === 104)],
  },
  {
    id: 102,
    type: WorkType.PERSONAL,
    icon: emptyfile,
    title: "Enel & Enel X Way",
    content: WorkData[WorkData.findIndex((x) => x.id === 102)],
  },
  {
    id: 1,
    type: WorkType.SCHOOL,
    icon: emptyfile,
    title: "Goodi",
    content: WorkData[WorkData.findIndex((x) => x.id === 1)],
  },
  {
    id: 2,
    type: WorkType.SCHOOL,
    icon: emptyfile,
    title: "Bulgari Hotels & Resorts",
    content: WorkData[WorkData.findIndex((x) => x.id === 2)],
  },
  {
    id: 3,
    type: WorkType.PERSONAL,
    icon: emptyfile,
    title: "Alia Servizi Ambientali",
    content: WorkData[WorkData.findIndex((x) => x.id === 3)],
  },
] as WorkFile[];

export const PhotoCollection = [
  {
    id: 0,
    title: "Golden Gate",
    location: "San Francisco",
    desc: "Sony a6000 - 18-135mm f/3.5-5.6",
    date: "March 22nd 2026",
    img: { src: "/DSC00287 Copy_Original.jpeg", height: 800, width: 1200 },
  },
  {
    id: 1,
    title: "Venice Beach",
    location: "Los Angeles",
    desc: "Sony a6000 - 18-135mm f/3.5-5.6",
    date: "August 13th 2025",
    img: { src: "/IMG_5792 Copy_Original.jpeg", height: 800, width: 1200 },
  },
  {
    id: 2,
    title: "Garzê 2",
    location: "Garzê Tibetan Autonomous Prefecture",
    desc: "Sony a6000 - 18-135mm f/3.5-5.6",
    date: "August 14th 2025",
    img: { src: "/IMG_0298.jpeg", height: 800, width: 1200 },
  },
  {
    id: 3,
    title: "Garzê",
    location: "Garzê Tibetan Autonomous Prefecture",
    desc: "Sony a6000 - 18-135mm f/3.5-5.6",
    date: "August 14th 2025",
    img: { src: "/IMG_0272 Copy.jpeg", height: 800, width: 1200 },
  },
  {
    id: 4,
    title: "Chongqing",
    location: "Chongqing",
    desc: "Sony a6000 - 18-135mm f/3.5-5.6",
    date: "August 21st 2025",
    img: { src: "/DSC01886.jpeg", height: 800, width: 1200 },
  },
  {
    id: 5,
    title: "don't open Internet Explorer",
    location: "home",
    desc: "Sony a6000 - 18-135mm f/3.5-5.6",
    date: "everyday",
    img: { src: "/IMG_9675_Original.jpeg", height: 800, width: 1200 },
  },
] as GalleryImage[];
