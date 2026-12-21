export const EMAIL = "kshitishbhatt8@gmail.com";

export const LINKS = {
  github: "https://github.com/Kshitish8",
  linkedin: "https://linkedin.com/in/kshitish-bhatt-678836272",
  youtube: "https://www.youtube.com/@kshitishbhatt",
  cv: `${import.meta.env.BASE_URL}Kshitish-Bhatt-Resume.pdf`,
};

export const NAV = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "beyond", label: "Beyond" },
  { id: "contact", label: "Contact" },
];

export const EDUCATION = [
  {
    label: "B.Tech Computer Engineering",
    place: "A.D. Patel Institute of Technology, CVM University",
    note: "Expected July 2027, CGPA 8.08",
  },
  {
    label: "Diploma in Computer Engineering",
    place: "Bhailalbhai and Bhikhabhai Institute of Technology",
    note: "CGPA 7.84",
  },
];

export const EXPERIENCE = [
  {
    role: "AI/ML Intern",
    org: "Prelytix Pvt. Ltd.",
    when: "MAY 2026 - JUN 2026",
    points: [
      "Built and evaluated machine learning models for predictive analytics.",
      "Handled data preprocessing, feature engineering and model testing.",
      "Researched emerging AI technologies to improve the quality of solutions.",
    ],
  },
  {
    role: "Software Intern",
    org: "InnoBrain Technologies",
    when: "JUL 2023 - AUG 2023",
    points: [
      "Built responsive web applications with HTML, CSS and JavaScript.",
      "Worked with developers to turn business requirements into working pages.",
      "Improved usability and frontend responsiveness.",
    ],
  },
  {
    role: "Junior Software Engineer Intern",
    org: "Infolabz IT Services Pvt. Ltd.",
    when: "SEP 2022 - OCT 2022",
    points: [
      "Built responsive web pages and reusable UI components for client projects.",
      "Worked closely with senior developers on delivery.",
    ],
  },
];

// Add `github` and `live` URLs to a project and the buttons appear automatically.
export const PROJECTS = [
  {
    id: "P-01",
    name: "Wellnest",
    kind: "Full-stack web app",
    stack: ["React", "Vite", "Supabase", "PWA"],
    summary:
      "A personal wellness planner that brings workouts, skincare, nutrition and care routines into one app.",
    body: [
      "Wellnest started as a planner for my own training and food routine and grew into a mobile-first app with a dashboard, progress charts, a calendar and a weekly review.",
      "It keeps data on the device first and syncs to the cloud when you sign in. Each section has its own colour identity, and the whole app switches between a Classic and a Performance theme.",
    ],
    points: [
      "Mobile layouts for phones, with a Profile hub, one-tap meal logging and swipeable workout stats.",
      "Responsive layouts built on container queries, checked across 13 widths in both themes.",
      "More than 140 unit tests plus database, cloud sync and regression suites.",
    ],
  },
  {
    id: "P-02",
    name: "AI News Summarizer",
    kind: "NLP web app",
    stack: ["Python", "Flask", "VADER", "spaCy"],
    summary:
      "Live headlines from Google News with summaries, sentiment, source bias and named entities.",
    body: [
      "Pulls live news from Google News RSS feeds, so it needs no paid news API key. You pick a category and country, and set the summary length.",
    ],
    points: [
      "VADER sentiment scoring on every headline.",
      "Named entity recognition with spaCy for people, organisations and places.",
      "Source bias labels from a curated mapping, across 20 countries and 7 categories.",
    ],
  },
  {
    id: "P-03",
    name: "Kai",
    kind: "Generative AI chatbot",
    stack: ["Python", "Flask", "OpenAI API"],
    summary:
      "A conversational assistant with prompt engineering, API handling and session-based memory.",
    body: [
      "Built while learning generative AI. The chat interface is plain HTML, CSS and JavaScript, and Flask handles the OpenAI calls.",
    ],
    points: [
      "Keeps conversation history per session.",
      "Runs without an API key by returning a local placeholder reply, so the app can be tried safely.",
    ],
  },
  {
    id: "P-04",
    name: "Gujarati Text-to-Speech",
    kind: "AI/ML course project",
    stack: ["Python", "pyttsx3", "Streamlit"],
    summary:
      "Turns Gujarati text into speech, offline, with audio export and a small web interface.",
    body: [
      "Converts Gujarati Unicode text to speech without needing an internet connection or API keys.",
    ],
    points: [
      "Batch conversion of many texts, with .wav and .mp3 export.",
      "Adjustable speed and volume, a command-line mode and a Streamlit interface.",
      "Unit tests for the converter class.",
    ],
  },
  {
    id: "P-05",
    name: "ML Prediction Suite",
    kind: "Internship work",
    stack: ["Python", "pandas", "scikit-learn"],
    summary:
      "Five end-to-end prediction models and a notebook for each day of the Prelytix internship.",
    body: [
      "A set of supervised learning projects from the Prelytix internship, each going from raw data to a trained and tested model.",
    ],
    points: [
      "Customer churn, house price, loan approval, student performance and taxi fare predictors.",
      "Daily notebooks covering data cleaning, feature engineering and evaluation.",
    ],
  },
  {
    id: "P-06",
    name: "Consultancy Website",
    kind: "Web development",
    stack: ["React", "TypeScript", "Vite", "Node"],
    summary: "A website for a consultancy practice, with a small server behind it.",
    body: [
      "A typed React front end built with Vite, paired with a Node server folder for the back end.",
    ],
    points: [],
  },
  {
    id: "P-07",
    name: "Wedding Website",
    kind: "Client work",
    stack: ["HTML", "CSS", "Bootstrap", "JavaScript"],
    summary: "A responsive wedding site delivered to a client, built alongside senior developers.",
    body: [
      "Designed for phones first, then tuned for desktop. Worked with senior developers through client delivery.",
    ],
    points: [],
  },
];

export const SKILLS = [
  { group: "Languages", items: ["Java", "Python", "C", "C++", "JavaScript"] },
  { group: "Web", items: ["React", "Flask", "HTML", "CSS", "Bootstrap", "Streamlit"] },
  {
    group: "AI and data",
    items: ["pandas", "NumPy", "scikit-learn", "Matplotlib", "VADER", "spaCy", "OpenAI API"],
  },
  { group: "Databases", items: ["MySQL", "Firebase", "Supabase"] },
  { group: "Tools", items: ["Git", "GitHub", "VS Code"] },
  {
    group: "Core subjects",
    items: [
      "Data structures and algorithms",
      "OOP",
      "DBMS",
      "Operating systems",
      "Computer networks",
    ],
  },
];

export const CERTS = [
  "AWS Academy Graduate, Cloud Foundations",
  "DSAG, Python for Data Science",
  "Be10x, AI Tools",
];

/* ---------------------------------------------------------------
   Personal sections. Edit the text here; the components just render it.
---------------------------------------------------------------- */

// The About photo is served from public/images/profile.webp.
export const PROFILE = {
  alt: "Portrait of Kshitish Bhatt",
  note: "hi, I'm Kshitish",
  photoNote: "that's me",
};

export const CURRENTLY = [
  { label: "Building", value: "Personal portfolio and software projects" },
  { label: "Exploring", value: "AI and machine learning" },
  { label: "Interested in", value: "Modern software engineering" },
  { label: "Outside coding", value: "Guitar and music" },
];

export const ACHIEVEMENTS = [
  {
    title: "First Prize, Folk Orchestra",
    detail: "CVMU Youth Fest Yugantar 2024",
  },
];

// icon names map to Lucide icons in components/Beyond.jsx
export const BEYOND = [
  {
    icon: "guitar",
    title: "Music and guitar",
    points: [
      "I enjoy playing guitar.",
      "I experiment with music and compose songs.",
      "I take part in musical performances.",
    ],
    tag: "First Prize, Folk Orchestra, Yugantar 2024",
  },
  {
    icon: "cpu",
    title: "Technology and curiosity",
    points: [
      "Exploring AI and emerging technologies.",
      "Experimenting with new tools.",
      "Learning by building things.",
    ],
  },
  {
    icon: "hammer",
    title: "Side projects",
    points: [
      "Personal experiments.",
      "Creative development ideas.",
      "Building things outside academic requirements.",
    ],
  },
  {
    icon: "gamepad",
    title: "Off the clock",
    points: ["Gaming.", "Music.", "Exploring interesting ideas."],
  },
];

// Add notes here and they appear automatically. Leave empty to show the empty state.
// { title, description, category, date: "2027-01-15", readingTime: "4 min", href: "https://..." }
export const JOURNAL = [];

// Visitor counter (GoatCounter, free for personal sites). Leave `code` empty to keep it off.
// Create a site at goatcounter.com, enable "Allow adding visitor counts on your website"
// in its settings, then put the site code (the part before .goatcounter.com) here.
export const COUNTER = {
  code: "kshitish"
};
