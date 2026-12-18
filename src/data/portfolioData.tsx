// ============================================
// portfolioData.tsx
// Content for each main section of the App page
// ============================================
import ImageHPao from '../assets/haunanipao.png';
import SunsetArt from '../assets/sunset.july2026.png';
import RangitotoArt from '../assets/rangitoto2026.png';
import CaterdayArt from '../assets/caterday.may.2026.png';
import FramedArt from '../assets/BB-Framed.png';
import HareArt from '../assets/hare.jpg';
import HartArt from '../assets/hart.jpg';
import HedwigArt from '../assets/hedwig.jpg';
import StarlingArt from '../assets/starling.jpg';
import KaulanaMahinaImage from '../assets/kaulanamahina.png';
import HappyHonuImage from '../assets/happyhonu.png';
import {
  Calendar,  Github,  Linkedin,  Link2,  Menu,  X,  Code,  Users,  Lightbulb,  Palette,  Target,  Compass,  MessageCircle,  Search,  ArrowRight,  ArrowUpRight,  Sparkles,} from "lucide-react";

export const iconMap: Record<string, React.ReactNode> = {
  Target: <Target size={32} />,
  Users: <Users size={32} />,
  Search: <Search size={32} />,
  MessageCircle: <MessageCircle size={32} />,
  Palette: <Palette size={32} />,
  Compass: <Compass size={32} />,
  Lightbulb: <Lightbulb size={32} />,
  Code: <Code size={32} />,
  Calendar: <Calendar size={20} />,
  Linkedin: <Linkedin size={20} />,
  Github: <Github size={20} />,
  Link2: <Link2 size={20} />,
};

export const hero = {
  badge: "Open to new opportunities",
  heading1: "Maker,",
  heading2: "Mentor,",
  heading3: "Curious Collaborator.",
  tagline: "Kia Ora, I\'m Haunani Pao",
  description:
    "Seasoned Product Designer blending UX and community to craft user-centric web experiences. Career spans product, enterprise, SaaS consultancy, startups, and government across the US, NZ, and Australia.",
  connect: "Find me:",
  location: "Auckland, NZ · Tāmaki Makaurau, Aotearoa",
  rights: "Right to Work in NZ & US",
};

export const heroImage = {
  name1: "Haunani",
  name2: "Pao",
  nickname: "Nani",
  src: ImageHPao,
  alt: "A Photo, a Nano Banana and a Prompt, walk into a cafe = Minimalist black and white vector portrait of Haunani Pao.",
};

export const myArtIntro = {
    sectionLabel: "What I make",
    heading1: "Practice ",
    heading2: "Makes Permanent",
    desc: "There was a stretch where my “drawing” was nothing but wireframes—boxes, arrows, and flows.  In tech, there’s an assumption that if you’re a designer, you must have drawing skills, right? Well, that was not always the case for my work.",
    descContinued: "In recent years, I practice my creativity through illustration and coding. I explore art across styles, and I keep building my self-taught practice in both digital and traditional mediums. Making something, just for the sake of it, keeps me curious, stretches my abilities, and—honestly—keeps it fun.",
};

type ArtworkImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

type Artwork = ArtworkImage & {
  id: string;
  title: string;
  medium: "Traditional" | "Digital";
  description: string;
  materials: string;
  practicing: string;
  detailWidthPercent: number;
  squareCorners: boolean;
  cover: ArtworkImage | null;
  additionalImages: ArtworkImage[];
};

const botanicalBeastiesFramed: ArtworkImage = {
  src: FramedArt,
  alt: "Four Botanical Beasties posters framed together",
  width: 3292,
  height: 4364,
};

export const artworks: Artwork[] = [
  {
    id: "rangitoto-matariki",
    title: "Rangitoto at Matariki",
    medium: "Digital",
    description: "A view of Rangitoto near dawn on 10 July 2026, with Matariki whetū and a waning crescent moon on Kāne, the 27th day of the Hawaiian lunar calendar.",
    materials: "Procreate",
    practicing: "Exploring a pre-dawn sky inspired by Van Gogh’s Starry Night",
    src: RangitotoArt,
    alt: "Illustration of Rangitoto beneath Matariki whetū and a waning crescent moon before dawn.",
    width: 4096,
    height: 2816,
    detailWidthPercent: 100,
    squareCorners: false,
    cover: null,
    additionalImages: [],
  },
  {
    id: "caterday",
    title: "Caterday",
    medium: "Traditional",
    description: "Purrfect Ginger / May 2026",
    materials: "Posca and Molotow acrylic markers in a Leuchtturm1917 notebook",
    practicing: "",
    src: CaterdayArt,
    alt: "Purrfect Ginger / May 2026, Cat illustration",
    width: 1886,
    height: 1886,
    detailWidthPercent: 80,
    squareCorners: true,
    cover: null,
    additionalImages: [],
  },
  {
    id: "abstract-sunset",
    title: "Sunset",
    medium: "Traditional",
    description: "A sketchbook study of a sunset at the beach, using bands of colour and repeated marks to suggest light on the water.",
    materials: "Posca and Molotow acrylic markers in a Leuchtturm1917 notebook",
    practicing: "",
    src: SunsetArt,
    alt: "Abstract beach sunset with bands of pink, teal, and orange, dotted with bright marks and stars.",
    width: 937,
    height: 1350,
    detailWidthPercent: 80,
    squareCorners: false,
    cover: null,
    additionalImages: [],
  },
  {
    id: "animal-series",
    title: "Botanical Beasties",
    medium: "Digital",
    description: "Four posters I made for the Botanical Beasties. I started with black and white because it's nice to focus on the idea and composition. Then I added colour themes and tried other compositions.  I ended up making patterns out of each illustration.  All up on my instagram.",
    materials: "Procreate",
    practicing: "",
    src: HartArt,
    alt: "Hart poster",
    width: 1200,
    height: 1800,
    detailWidthPercent: 80,
    squareCorners: false,
    cover: botanicalBeastiesFramed,
    additionalImages: [
      { src: HareArt, alt: "Hare poster", width: 1200, height: 1800 },
      { src: StarlingArt, alt: "Starling poster", width: 1200, height: 1800 },
      { src: HedwigArt, alt: "Hedgehog poster", width: 1200, height: 1800 },
      botanicalBeastiesFramed,
    ],
  },
];

export const stats = [
  { number: "20+", label: "Years Experience" },
  { number: "100+", label: "Projects" },
  { number: "50+", label: "Usability Studies" },
  { number: "40+", label: "Clients" },
];

export const workIntro = {
    sectionLabel: "Selected Work",
    heading1: "My Adventures in ",
    heading2: "Making and Participating",
    desc: "These are some of the explorations I've done in Design, Coding and Art.",
  };

export const caseStudies = [  
    {
    tag: "Cultural Tech · React · Work in Progress",
    title: "Kaulana Mahina | Hawaiian Lunar Calendar",
    image: { src: KaulanaMahinaImage, width: 1254, height: 848 },
    desc: "A real-time Hawaiian lunar cycle tracking app that calculates nightly moon phases, grounded in how pre-contact Hawaiians understood time through the natural world. This project is my way of reconnecting with ancestral knowledge through code—using live astronomical data in a modular React system that evolves as I do.",
    link: "https://kaulana-mahina.vercel.app",
    linkText: "View tonight's moon phase",
  },
    {
    tag: "Full Stack Dev · LLM · Web 3 Hackathon",
    title: "Happy Honu \u2014 Web3 Game",
    image: { src: HappyHonuImage, width: 1635, height: 1259 },
    desc: "Some 3 years later after the thirdweb Web3 gaming hackathon, I revisited Happy Honu through a 4 day agentic collaboration with Codex, modernising the codebase, redesigning the mobile and desktop experiences, and adding social and web authentication, persistent layer scores and achievements.",
    link: "https://happyhonu.vercel.app/",
    linkText: "Play Happy Honu",
  },
  // {
  //   tag: "Web3 · Fusion Talks · Developer Relations ",
  //   title: "A Designer\u2019s Journey in Art, Tech, and Web3",
  //   desc: "I share my maker journey across tech and creativity, expanding my skills through hands-on Web3 projects and experiences. From coding in hackathons and supporting Web3 developer relations for an artist app on Polygon, to creating and hosting Fusion Talks\u2014deep conversations with people building in Web3.",
  //   link: "https://haunanipao.medium.com/exploring-the-intersection-a-designers-journey-in-art-tech-and-web3-collaboration-e4bb14969fcb",
  //   linkText: "Read case study",
  // },
  // {
  //   tag: "Codesign Workshop · Community",
  //   title: "#SecretlyImprov Codesign Workshop",
  //   desc: "Organised and supported #SecretlyImprov, a co-design workshop blending UX and improv, in collaboration with a colleague who led the techniques. Created event collateral and helped shape the experience, exploring how casual design conversations spark unexpected ideas. Featured at UX Auckland community events.",
  //   link: "https://haunanipao.medium.com/the-secretlyimprov-codesign-workshop-unexpected-ideas-take-root-4ecb61547d15",
  //   linkText: "Read case study",
  // },


];

export const capability = {
    sectionLabel: "Capabilities",
    heading1: "Bridging the gap ",
    heading2: "between Design and Code",
    desc: "My work bridges design, research, and delivery\u2014shaped by years across product, enterprise, and government. I\u2019m now expanding into full-stack development, vibe coding and Web3 to deepen how I build and collaborate.",
  };

export const skills = {
  leadership: [
    "Client-facing",
    "Design Team Management",
    "Design Sprints",
    "Workshop Facilitation",
    "Mentoring Designers",
    "Public speaking",
  ],
  strategy: [
    "Research",
    "Concept Design",
    "Product Design",
    "Service Design",
    "Information Design",
    "Quant/Qual Research",
  ],
  experience: [
    "User Interface",
    "Interaction Design",
    "Brand",
    "UX Writing",
    "Illustration",
  ],
  build: [
    "Functional Design",
    "Design Systems",
    "JavaScript / TypeScript",
    "HTML / CSS",
    "React",
    "API / DB / SQL",
    "GitHub / Vercel",
  ],
};

export const industries = [
  "Art",
  "Community",
  "Computers",
  "Culture",
  "Education",
  "Energy",
  "Entertainment",
  "Finance",
  "Games",
  "Government",
  "Healthcare",
  "Insurance",
  "Media",
  "Mortgage",
  "Non-Profit",
  "Retail",
  "Sensitive Subjects",
  "Social Good",
  "Technology",
  "Tourism",
  "Web3",
];

export const principleIntro = {
    sectionLabel: "How I Work",
    heading1: "My Design Principles & ",
    heading2: "Collaboration Philosophy",
    desc: "How I think, collaborate and build is shaped by curiosity, human experience and a willingness to explore. I bring together design, technology and human–AI collaboration to create thoughtful solutions, continually questioning, learning and refining along the way.",
    retrospective: "I approach working with artificial intelligence much as I approach working with people — with curiosity, respect, clear communication and a willingness to question. I work with large language models (LLMs) and autonomous coding agents to research, explore, prototype and build. I delegate execution, interrogate reasoning, test assumptions and take responsibility for the decisions that shape the final experience. Understanding why something works is as important to me as getting it to work.",
  };

export const designPrinciples = [
  {
    icon: "Target",
    title: "Plan",
    desc: "I like to establish intentions, constraints and priorities before diving into solutions. I use AI to explore possibilities, anticipate challenges and break complex problems into manageable tasks, leaving room for discovery and change.",
  },
  {
    icon: "Users",
    title: "Collaborate",
    desc: "I form working agreements with people and AI agents, defining expectations, responsibilities and boundaries. I value respectful communication, constructive disagreement and shared understanding — preferably over a hot beverage.",
  },
  {
    icon: "Search",
    title: "Research",
    desc: "I use qualitative and quantitative research to understand people and their experiences. I work with LLMs to investigate unfamiliar subjects, explore alternative perspectives and challenge assumptions, verifying findings against evidence and lived experience.",
  },
  {
    icon: "MessageCircle",
    title: "Feedback",
    desc: "I invite people into the design process through conversation, observation and show-and-tell sessions. I use AI to explore alternatives and accelerate iteration, while keeping human feedback central to evaluating the experience.",
  },
  {
    icon: "Palette",
    title: "Focused Design",
    desc: "I bring human experience, cultural context and technical understanding into my design decisions. I work with AI coding agents to prototype, implement and refine solutions, retaining creative direction and responsibility for the outcome.",
  },
  {
    icon: "Compass",
    title: "Explore & Grow",
    desc: "I explore emerging technologies through making. Working alongside people and AI agents allows me to investigate unfamiliar territory, ask why, develop new skills and put learning into practice. And Practice Makes Permanent.",
  },
];

export const communityIntro = {
    sectionLabel: "Community",
    heading1: "Giving ",
    heading2: "Back",
    desc: "",
  };

export const uxa = {
  heading1: "Managing Organiser since 2013",
  heading2: "User Experience Auckland",
  desc: "I'm the Managing Organiser of User Experience Auckland, a volunteer-led community creating fun industry and networking events, where designers come together to learn, share what they know and grow their craft.",
  stats: [
    { number: "3,300+", label: "Meetup Members" },
    { number: "150+", label: "Events Since 2010" },
    { number: "14yrs", label: "And Counting" },
    { number: "4.7/5", label: "614 Meetup Ratings" },
  ],
  label: "Visit UX Auckland's Linktree",
  link: "https://linktr.ee/uxauckland",
};

export const adplist = {
  heading1: "Mentor since 2021 · ADPList",
  heading2: "ADPList Mentor",
  desc: "Mentoring the next generation of designers through ADPList — helping them navigate career pivots, grow their craft, and build confidence across disciplines and time zones.",
  stats: [
    { number: "50+", label: "Designers" },
    { number: "14", label: "Countries" },
    { number: "2100", label: "Minutes" },
  ],
  label: "View My ADPList Profile ",
  link: "https://adplist.org/mentors/haunani-pao",

  // I didn't include author's name, just where they came from.
  quotes: [
    { text: "Haunani has incredible insight and empathy. The feedback I received was both professional and genuinely helpful. I really appreciated how constructive the advice was — Haunani noticed the areas where I could improve with sharp observation and pointed them out honestly but kindly. That honesty was something I truly valued, because it’s what helps me grow. She was very encouraging and made me feel completely safe and supported, without any sense of judgment.", author: "ADPList Mentee - NZ" },
    { text: "Haunani Pao redefines what it means to \"go above and beyond\". She searched for the best solutions for my specific situations by taking the time to research my learning environment. She not only gave me functional next steps but took the time to ensure I had a deep understanding of the outlook and attitude I should have toward my endeavor. Throughout it all she maintained a light hearted and genuine personality.", author: "ADPList Mentee - USA" },
    { text: "After the session with Haunani, I feel uplifted and ready for my next steps. She is such a generous, tactful and knowledgeable mentor. I enjoyed our conversation about the design, job searching uncertainties and vulnerability. Her review of my CV and portfolio was very insightful and gave me new perspectives I had not thought about. Haunani is a great storyteller and provided me with helpful resources to look at to improve my storytelling. Thank you for meeting with me, Haunani!", author: "ADPList Mentee - NZ" },
    { text: "This is a long overdue review. I had a valuable conversation with Haunani regarding the challenges junior designers often face when upper management treats them harshly. Haunani's compassionate and understanding approach made her a valuable resource, and I believe her advice would be beneficial to any junior designer facing similar challenges.", author: "ADPList Mentee - China" },
    { text: "Wow! Meeting Haunani was exceptional – she understood exactly the challenges I face and had tons of recommendations and advices. We exceeded our session time by far and I’m very grateful that she took the time to exchange with me and get to know me better. She has an incredible knowledge about UX Research, Research Ops and Leadership. She is very approachable and took her time to listen, explain and answer all my questions. Haunani is wonderful mentor who truly cares about the mentee. I can fully recommend a mentoring session with her and I'm looking forward to meet her again in the future.", author: "ADPList Mentee - Germany" },
  ],
};

// For future idea still brewing in the cranium.
export const aboutNani = {
  facts: [
    {
      label: "Currently",
      value:
        "Returning to active work · Coaching · Managing UX Auckland · Growing vibe coding skills",
    },
    {
      label: "Work Rights",
      value: "Available to work legally in both USA and Aotearoa / New Zealand",
    },
    {
      label: "Outside Work",
      value: "Art journey in traditional & digital mediums",
    },
    {
      label: "Volunteering",
      value: "UX Auckland · ADPList mentor · Wāhine in Tech founder",
    },
  ],
};

export const contact = {
  sectionLabel: "Get in touch", 
  heading1: "Let's ",
  heading2: "Talk",
  desc1: "Open to freelance/contract opportunities in UX/Product Design, Coding and Web3.",
  desc2: "Open to UX/Product Design, Coding and Web3 opportunities.",
  links: [
    {
      label: "Let's Talk",
      href: "https://calendly.com/uxauckland/meet-with-haunani",
      icon: "Calendar",
      primary: true,
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/haunani/",
      icon: "Linkedin",
      primary: false,
    },
    {
      label: "GitHub",
      href: "https://github.com/haunanipao",
      icon: "Github",
      primary: false,
    },
    {
      label: "CV on Linktree",
      href: "https://linktr.ee/haunanipao",
      icon: "Link2",
      primary: false,
    },
  ],
};
