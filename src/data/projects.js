/**
 * PROJECTS - edit this file only; the Projects section updates automatically.
 *
 * ORDER = the order shown on the page (best / most relevant first).
 * The first FEATURED_COUNT projects are shown big on the home page;
 * the rest appear under "View all projects".
 *
 * Fields:
 *   title, subtitle, desc, tech[]      (required)
 *   category   "Full Stack" | "AI / ML" | "DSA" | ...  (used for the filter in "View all")
 *   image      imported image (optional - a gradient card is used if missing)
 *   github     repo URL  (leave "" to hide the button)
 *   live       deployed URL (leave "" to hide the button)
 *
 * To add a project:
 *   1. put its screenshot in src/assets (e.g. mynewproject.jpg) and import it below
 *   2. copy one object below, change the fields
 */
import wanderlust from "../assets/wanderlust.jpg";
import yorsa from "../assets/yorsa.jpg";
import vantra from "../assets/vantra.jpg";
import scar from "../assets/scar.jpg";
import kulprit from "../assets/kulprit.jpg";
import kalix from "../assets/kalix.jpg";
import fluke from "../assets/fluke.jpg";

export const FEATURED_COUNT = 3;

export const projects = [
  {
    title: "fluke",
    subtitle: "AI Interview preparation agent",
    category: "AI-Full Stack",
    image: fluke,
    desc: "A full-stack Ai mock interview platform that parses a resume and runs interviews, CS fundamentals mcq tests, roadmap designing. ",
    tech: ["Node.js", "Express", "MongoDB", "React.js", "Ollama", "Groq", "Hugging Face"],
    github: "https://github.com/Sparky-2501/AI-major-project-1-FLUKE",
    live: "https://fluke-e2s2.onrender.com/",
  },
  {
    title: "Scar",
    subtitle: "Amazon like e-commerce platform ",
    category: "Full Stack",
    image: scar,
    desc: "(Next.js 16, TypeScript, MongoDB) with product browsing, typo-tolerant search, cart, checkout and order history, so customers can find and buy menswear without creating a password. It is server-rendered with a custom search that handles misspellings, and runs on Vercel with MongoDB Atlas, Cloudinary and a CI-style push-to-deploy flow from GitHub.",
    tech: ["MERN stack", "Docker", "NGINX"],
    github: "https://github.com/Sparky-2501/dev-major-project-5-SCAR",
    live: "https://scar-nine-olive.vercel.app/",
  },
  {
    title: "Yorsa",
    subtitle: "Zoom like Full Stack Real-time Meeting Platform",
    category: "Full Stack",
    image: yorsa,
    desc: "A real-time video conferencing application built using React, Node.js, WebRTC, Socket.io, enabling video calls, screen sharing, and group communication.",
    tech: ["MongoDB","Express.js","React", "Node.js", "WebRTC", "Socket.io", "llm" ],
    github: "https://github.com/Sparky-2501/dev-major-project-2-YORSA", 
    live: "https://yorsa.onrender.com/"
  },
  {
    title: "Wanderlust",
    subtitle: "Airbnb like Full Stack Rental Platform",
    category: "Full Stack",
    image: wanderlust,
    desc: "A full-stack Airbnb-style application. Includes CRUD listings of properties, authentication, reviews, image uploads, validation, and deployment.",
    tech: ["Node.js", "Express", "MongoDB", "EJS", "Cloudinary", "Passport.js", "Mapbox"],
    github: "https://github.com/Sparky-2501/major-project-1-WANDERLUST",
    live: "https://wanderlust-gns2.onrender.com/",
  },
  
  {
    title: "Vantra",
    subtitle: "Uber like Full Stack Ride Hailing Platform",
    category: "Full Stack",
    image: vantra,
    desc: "A full-stack ride hailing application. It includes a distributed architecture with microservices, real-time communication, and a user-friendly interface for booking rides.",
    tech: ["MongoDB","Express.js","React", "Node.js","Microservices"],
    github: "https://github.com/Sparky-2501/dev-major-project-3-VANTRA",
    live: "",
  },

  

  {
    title: "Scout",
    subtitle: "a personalized website to find open opportunities on different platforms using local llm(ollama).",
    category: "LLM",
    image: kalix,
    //desc: "a personalized website for interview preparation using local llm(ollama).",
    tech: ["JavaScript","Ollama"],
    github: "",
    live: "",
  },

    // ---- TEMPLATE: copy, uncomment and fill in ----
  // {
  //   title: "My New Project",
  //   subtitle: "One line about what it is",
  //   category: "AI / ML",
  //   image: null,
  //   desc: "2-3 sentences: what problem it solves, how you built it, what you learned.",
  //   tech: ["Python", "FastAPI"],
  //   github: "https://github.com/Sparky-2501/...",
  //   live: "",
  // },
];
