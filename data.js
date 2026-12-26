/**
 * ============================================================
 * PORTFOLIO DATA — edit this file to personalize your site
 * ============================================================
 * Everything the site displays (and the terminal knows) lives here.
 * Replace the placeholder values with your real info.
 */

export const DATA = {
  /* ---------- Identity ---------- */
  name: "Madhav Bais ",
  firstName: "Madhav",
  // Used in the nav brand and terminal prompt host
  handle: "Madhav Bais",
  role: "Software Developer & DevOps Engineer",
  // The line after "I build..." on the hero
  roleLine: "thoughtful things for the web.",
  tagline:
    "I'm a developer who enjoys turning ideas into clean, useful, and delightful digital experiences. This is my corner of the internet — have a look around, or just ask the terminal.",
  location: "Pune, India",
  availability: "Currently Working",
  focus: "Web / Software / Infrastructure",
  email: "BaisMadhav@gmail.com",
  // Optional: path to your resume/CV file (e.g. "./resume.pdf") or a URL
  resumeUrl: "NA",
  // Short caption shown under the portrait
  portraitCaption: "Building with curiosity.",
  // Optional: set to an image path like "./images/me.jpg" to show a photo.
  // Leave as "" to show the monogram instead.
  portraitImage: "",

  /* ---------- Social links ---------- */
  // "icon" options: github, linkedin, twitter, x, instagram, dribbble, website, mail
  socials: [
    { label: "GitHub", handle: "@Madhav112355678", url: "https://github.com/Madhav112355678", icon: "github" },
    { label: "LinkedIn", handle: "madha bais", url: "https://www.linkedin.com/in/madhav-bais-03b6732a5", icon: "linkedin" },
    { label: "X / Twitter", handle: "@yourname", url: "https://x.com/yourname", icon: "x" },
    { label: "Email", handle: "baismadhav3@gmail.com", url: "mailto:baismadhav3@gmail.com", icon: "mail" }
  ],

  /* ---------- About ---------- */
  about: {
    paragraphs: [
"Hey! I'm Madhav, a software developer and DevOps engineer based in Pune. I like building things that live on the internet — from the backend systems that power them to the infrastructure and pipelines that keep them running smoothly.",
"I care about clean architecture, reliable automation, and making complex systems feel straightforward. When I'm not at the keyboard, you'll probably find me exploring something new, reading, or tinkering with a side project.",
"Right now I'm focused on growing as an engineer and working on systems and projects that make a real difference."
    ],
    facts: [
      { label: "Location", value: "Pune, India" },
      { label: "Experience", value: "6+ Months" },
      { label: "Education", value: "Diploma in Engineering / MSBTE" },
      { label: "Interests", value: "Design, open source, learning" }
    ]
  },

  /* ---------- Projects ---------- */
  // "featured: true" makes the card span wider on desktop.
  // "image" is optional (path or URL). "links" can include live, github.
  projects: [
    {
      name: "Project One",
      type: "Web App",
      description:
        "A short description of this project — what it does, the problem it solves, and what makes it interesting. Replace this with your real project.",
      stack: ["React", "Node.js", "MongoDB"],
      image: "",
      featured: true,
      links: {
        live: "https://example.com",
        github: "https://github.com/yourname/project-one"
      }
    },
    {
      name: "Project Two",
      type: "Tool / Library",
      description:
        "Another project description. Explain the idea, your role, and the impact or what you learned building it.",
      stack: ["Python", "FastAPI", "PostgreSQL"],
      image: "",
      featured: false,
      links: {
        live: "",
        github: "https://github.com/yourname/project-two"
      }
    },
    {
      name: "Project Three",
      type: "Personal Project",
      description:
        "A third project. Keep it concise but specific — concrete details beat buzzwords.",
      stack: ["JavaScript", "Three.js", "CSS"],
      image: "",
      featured: false,
      links: {
        live: "https://example.com",
        github: "https://github.com/yourname/project-three"
      }
    }
  ],

  /* ---------- Skills ---------- */
  // Group your skills however makes sense. "icon" options: code, server, tool, design
  skills: [
    {
      title: "Frontend",
      subtitle: "Interfaces & experiences",
      icon: "code",
      items: ["HTML & CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"]
    },
    {
      title: "Backend",
      subtitle: "Logic & data",
      icon: "server",
      items: ["Node.js", "Express", "Python", "REST APIs", "PostgreSQL", "MongoDB"]
    },
    {
      title: "Tools",
      subtitle: "Workflow & shipping",
      icon: "tool",
      items: ["Git & GitHub", "VS Code", "Linux", "Docker", "Figma", "Vercel"]
    },
    {
      title: "Also into",
      subtitle: "Always learning",
      icon: "spark",
      items: ["Three.js", "Performance", "Accessibility", "UI/UX", "Open Source"]
    }
  ],

  /* ---------- Experience ---------- */
  // Each entry: role, company, period, description (string or array of bullet strings), tags (optional)
  experience: [
    {
      role: "Your Role",
      company: "Company / Organization",
      period: "2024 — Present",
      description: [
        "Describe what you do here and the impact you've made.",
        "Add a second point with something concrete you built or improved."
      ],
      tags: ["JavaScript", "React", "Node.js"]
    },
    {
      role: "Previous Role",
      company: "Another Company",
      period: "2022 — 2024",
      description: [
        "What you worked on and what you learned.",
        "A highlight or achievement you're proud of."
      ],
      tags: ["Python", "APIs"]
    },
    {
      role: "Education / Earlier",
      company: "University or Program",
      period: "2018 — 2022",
      description:
        "A note about your education, a bootcamp, or an early experience that shaped you.",
      tags: []
    }
  ],

  /* ---------- Terminal Q&A ---------- */
  // The terminal uses this to answer free-form questions.
  // "commands" are exact command names. "knowledge" entries are matched by keywords.
  // Add/edit these so the terminal answers sound like you.
  terminal: {
    welcome: "Welcome to my interactive portfolio terminal.",
    hint: "Type 'help' to see commands, or just ask a question like \"who are you?\"",
    // Suggested quick-question chips shown in the terminal
    suggestions: [
      "Who are you?",
      "What do you do?",
      "Show your projects",
      "What are your skills?",
      "How can I contact you?"
    ],
    // Keyword-matched Q&A. "keywords" are checked against the user's input (lowercased).
    // "answer" can be a string or an array of strings (lines). Use \n for line breaks.
    knowledge: [
      {
        keywords: ["who are you", "about you", "tell me about yourself", "introduce", "your name", "who is"],
        answer: [
          "Hey! I'm [NAME], a [ROLE] based in [LOCATION].",
          "[TAGLINE]",
          "\nType 'projects' to see what I've built, or 'contact' to reach me."
        ]
      },
      {
        keywords: ["what do you do", "what do you work on", "your role", "job", "profession", "work"],
        answer: [
          "I'm a [ROLE]. [ROLE_LINE]",
          "My main focus is [FOCUS]. I'm currently [AVAILABILITY]."
        ]
      },
      {
        keywords: ["project", "projects", "work", "built", "portfolio", "made", "build"],
        answer: "__PROJECTS__"
      },
      {
        keywords: ["skill", "skills", "stack", "tech", "technologies", "tools", "know", "languages"],
        answer: "__SKILLS__"
      },
      {
        keywords: ["experience", "career", "history", "background", "job", "work history", "education"],
        answer: "__EXPERIENCE__"
      },
      {
        keywords: ["contact", "email", "reach", "hire", "connect", "message", "touch", "social"],
        answer: "__CONTACT__"
      },
      {
        keywords: ["where", "location", "based", "city", "country", "live"],
        answer: "I'm based in [LOCATION]."
      },
      {
        keywords: ["available", "hire", "freelance", "open", "opportunity", "looking"],
        answer: "Current status: [AVAILABILITY]. Feel free to reach out at [EMAIL]."
      },
      {
        keywords: ["hello", "hi", "hey", "yo", "howdy", "sup", "greetings"],
        answer: "Hey there! 👋 Nice to meet you. Ask me anything — try 'about', 'projects', or 'contact'."
      },
      {
        keywords: ["resume", "cv"],
        answer: "You can reach out via [EMAIL] and I'll be happy to share my resume."
      },
      {
        keywords: ["fun", "hobby", "hobbies", "interest", "interests", "free time"],
        answer: "Outside of coding, I'm into: [INTERESTS]. (Edit this answer in data.js to make it yours!)"
      }
    ],
    // Fallback when nothing matches
    fallback: [
      "Hmm, I don't have an answer for that yet.",
      "Try: 'about', 'projects', 'skills', 'experience', or 'contact'.",
      "You can also type 'help' to see all commands."
    ]
  }
};
