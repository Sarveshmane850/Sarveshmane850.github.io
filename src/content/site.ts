/**
 * ─────────────────────────────────────────────────────────────
 *  EDIT EVERYTHING ABOUT YOU HERE.
 *  Components read only from this file, so you never need to
 *  touch layout code to update your details, projects or journey.
 *
 *  Anything still in [SQUARE BRACKETS] is a placeholder to replace.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  name: "Sarvesh Mane",
  /** Short form used in the nav wordmark, loader and footer. */
  shortName: "Sarvesh",
  role: "QA Automation Engineer · AI Engineer",
  location: "Pune, India",
  email: "maneyash850@gmail.com",
  linkedin: "https://www.linkedin.com/in/sarvesh-mane-734834358",
  github: "https://github.com/Sarveshmane850",
  /** Public URL once deployed (used for SEO metadata + sitemap). */
  url: "https://sarveshmane850.github.io",
  /** Put a photo at /public/portrait.jpg and set this to "/portrait.jpg". */
  portrait: "/portrait.jpg" as string | null,
  availability: {
    open: true,
    label: "Open to QA + AI opportunities",
  },
};

export const hero = {
  greeting: "Hi, I'm",
  /**
   * Headline, line by line. Words marked `accent` get an underline that
   * draws in turn; `signal` makes a word orange.
   */
  headline: [
    [{ t: "I automate" }, { t: "quality", accent: true }],
    [{ t: "by day, and build" }],
    [{ t: "AI agents", accent: true, signal: true }, { t: "by night." }],
  ] as { t: string; accent?: boolean; signal?: boolean }[][],
  intro:
    "QA Automation Engineer at Cognizant, testing Pega applications with Selenium, Playwright and Robot Framework. Off the clock I build with LLMs, AI agents, MCP and computer vision, and bring the best of it back into testing.",
  /** Lines streamed in the "agent run" card beside the 3D graph (an illustration, not real output). */
  trace: [
    "parse     → LoginTest.java (Selenium)",
    "map       → locators → Playwright selectors",
    "generate  → login.robot",
    "run       → robot --outputdir results",
    "heal      → 1 locator updated, re-run",
    "done      ✓ suite green",
  ],
};

/** The two sides of the work, shown in the split "Day / Night" section. */
export const sides = [
  {
    key: "day",
    label: "By day",
    title: "QA Automation",
    where: "Cognizant Technology Solutions",
    body: "Designing and running functional and regression suites for Pega applications, keeping in-sprint automation current, and running it all through Azure DevOps pipelines.",
    tools: ["Selenium", "Playwright", "Robot Framework", "TestNG", "Cucumber BDD", "Azure DevOps", "Jira", "Zephyr"],
  },
  {
    key: "night",
    label: "By night",
    title: "AI Engineering",
    where: "Personal projects & research",
    body: "Building with LLMs, AI agents and Model Context Protocol, plus computer vision with YOLOv8. The goal: autonomous test agents, prompt-driven test generation and smarter defect workflows.",
    tools: ["LLMs", "AI Agents", "MCP", "Computer Vision", "YOLOv8", "SVM", "Python", "GitHub Copilot"],
  },
];

export const about = {
  statement: [
    { text: "I spend my days making sure software", accent: false },
    { text: "works,", accent: true },
    { text: "and my nights teaching machines to", accent: false },
    { text: "help test it.", accent: true },
  ],
  columns: [
    {
      title: "What I do",
      body: "Test design, automation and regression for enterprise Pega applications: scripts that stay maintained, pipelines that run them, and defects tracked to closure.",
    },
    {
      title: "What I explore",
      body: "LLMs, AI agents, MCP and computer vision. I learn by building, from a published YOLOv8 + SVM study to agents that write and migrate tests.",
    },
    {
      title: "Where they meet",
      body: "AI-assisted QA: migrating suites with an agent, generating automated tests from manual cases, and letting tools do the repetitive part so testers can think.",
    },
  ],
  facts: [
    { label: "Based in", value: "Pune, India" },
    { label: "Day job", value: "QA Automation · Cognizant" },
    { label: "Exploring", value: "LLMs · Agents · MCP" },
    { label: "Education", value: "B.Tech CSE · PCCOE" },
  ],
};

export const skills = [
  {
    category: "Test Automation",
    note: "Day-to-day",
    items: ["Selenium", "Playwright", "Robot Framework", "TestNG", "Cucumber BDD"],
  },
  {
    category: "AI & ML",
    note: "Where my curiosity goes",
    items: ["LLMs", "AI Agents", "MCP", "Computer Vision", "YOLOv8", "SVM", "GitHub Copilot"],
  },
  {
    category: "Languages",
    note: "Write it, query it",
    items: ["Java", "Python", "C#", "SQL / MySQL"],
  },
  {
    category: "API & CI/CD",
    note: "Test it, ship it",
    items: ["Postman", "Bruno", "Jenkins", "Azure DevOps", "Git"],
  },
  {
    category: "QA Practice",
    note: "The craft",
    items: ["Functional testing", "Test case design", "Regression", "Defect tracking", "Jira", "Zephyr", "Pega testing"],
  },
];

export type ProjectVisualKind = "migration" | "testgen" | "vision" | "web" | "agents" | "rag" | "fraud" | "workflow";

export type ProjectLink = { label: string; href: string | null; icon: "github" | "demo" | "paper" };

export type Project = {
  id: string;
  index: string;
  title: string;
  tagline: string;
  /** Badge text. "concept" projects also get a disclaimer in the case study. */
  status: "work" | "research" | "live" | "in-progress" | "concept";
  visual: ProjectVisualKind;
  problem: string;
  solution: string;
  /** Short pipeline shown in the case study, left to right. */
  flow: string[];
  features: string[];
  stack: string[];
  /** Buttons. A null href shows a labelled "pending" state instead of a broken link. */
  links: ProjectLink[];
  /** Shown instead of buttons when the work can't be shared (e.g. built for a client). */
  privateNote?: string;
  /** Optional node labels for the "agents" (4) and "workflow" (5) visuals. */
  visualLabels?: string[];
};

export const projects: Project[] = [
  {
    id: "migration-agent",
    index: "01",
    title: "Selenium → Playwright Migration Agent",
    tagline: "An AI agent that converts legacy Java Selenium scripts into Python Playwright tests on Robot Framework.",
    status: "work",
    visual: "migration",
    problem:
      "A large suite of Java Selenium scripts needed to move to Robot Framework with Playwright. Rewriting every script by hand is slow and easy to get subtly wrong.",
    solution:
      "Built an agent that reads the Selenium scripts and produces equivalent Robot Framework + Playwright tests, with GitHub Copilot assisting the conversion and Git keeping the migrated suite versioned and up to date.",
    flow: ["Java Selenium", "Parse", "Convert", "Robot + Playwright", "Run & review"],
    features: [
      "Agent-driven conversion of Selenium scripts",
      "Output in Robot Framework with the Playwright library",
      "GitHub Copilot assisting the migration",
      "Migrated suite version-controlled with Git",
    ],
    stack: ["Python", "Robot Framework", "Playwright", "Java Selenium", "GitHub Copilot", "Git"],
    links: [],
    privateNote: "Built at Cognizant. The code belongs to the client project, so it isn't public.",
  },
  {
    id: "llm-test-generation",
    index: "02",
    title: "LLM Test Case Generation",
    tagline: "Using LLMs to turn manual test cases into automated test scripts, so automation keeps pace with the sprint.",
    status: "work",
    visual: "testgen",
    problem: "Manual test cases pile up faster than they can be automated, which leaves regression coverage behind the product.",
    solution:
      "Feed manual test cases to different LLMs to draft automated scripts, then review and fit them into the existing framework. Runs alongside in-sprint automation and Azure DevOps regression pipelines.",
    flow: ["Manual case", "Prompt", "LLM draft", "Review", "Automated test"],
    features: [
      "Prompt-driven generation of automated tests from manual cases",
      "Compared output across different LLMs",
      "Human review before scripts join the suite",
      "Fits in-sprint automation and Azure DevOps regression runs",
    ],
    stack: ["LLMs", "Prompt Engineering", "Java Selenium", "Robot Framework", "Azure DevOps"],
    links: [],
    privateNote: "Part of my work at Cognizant, so there's no public repo.",
  },
  {
    id: "road-accident-detection",
    index: "03",
    title: "Road Accident Detection: SVM vs YOLOv8",
    tagline: "A comparative computer-vision study that detects vehicle damage and predicts crash severity, served in a Flask web app.",
    status: "research",
    visual: "vision",
    problem: "Judging how severe a motor-vehicle crash is from images is slow and subjective when done by eye.",
    solution:
      "A dual-model pipeline: YOLOv8 detects vehicles and damage regions, and an SVM classifier uses the extracted image features to sort crashes into severity classes. Both are compared with precision, recall and F1-score inside a Flask web application.",
    flow: ["Image", "YOLOv8 detect", "Features", "SVM classify", "Severity"],
    features: [
      "YOLOv8 object detection and spatial analysis of vehicle damage",
      "SVM classifier for crash-severity classes",
      "Evaluated with precision, recall and F1-score against baselines",
      "Flask web application front end",
      "Research paper indexed in Scopus",
    ],
    stack: ["Python", "YOLOv8", "SVM", "Computer Vision", "Flask"],
    links: [
      { label: "Scopus paper", href: "https://www.scopus.com/pages/publications/105034851383", icon: "paper" },
      { label: "GitHub", href: null, icon: "github" },
    ],
  },
  {
    id: "study-notion",
    index: "04",
    title: "StudyNotion: EdTech Platform",
    tagline: "A full-stack learning platform where students browse, buy and take courses, and instructors create and manage them.",
    status: "live",
    visual: "web",
    problem: "Students and instructors need one place to publish, discover, buy and follow online courses.",
    solution:
      "A MERN-stack app with Redux state management and a responsive Tailwind UI: course management for instructors, plus ratings and reviews, a shopping cart and interactive lessons for students.",
    flow: ["Browse", "Cart", "Purchase", "Learn", "Review"],
    features: [
      "Course creation and management for instructors",
      "Ratings, reviews and a shopping cart",
      "Interactive learning flow",
      "Redux for predictable state",
      "Responsive UI with Tailwind CSS",
    ],
    stack: ["MongoDB", "Express.js", "React.js", "Node.js", "Redux", "Tailwind CSS"],
    links: [
      { label: "Live demo", href: "https://edtech-website.vercel.app", icon: "demo" },
      { label: "GitHub", href: null, icon: "github" },
    ],
  },
];

/**
 * AI LAB — personal AI projects, shown as their own section under the main work.
 * They start as "concept". When you build one: set status to "in-progress" or "live",
 * paste the GitHub / demo URLs, and only add results you can show.
 */
export const labProjects: Project[] = [
  {
    id: "mcp-test-agent",
    index: "L1",
    title: "MCP-Powered Exploratory Test Agent",
    tagline: "An LLM agent that drives a real browser through Model Context Protocol tools, explores an app, and writes Playwright tests for what it finds.",
    status: "concept",
    visual: "agents",
    visualLabels: ["browser", "DOM", "tests", "report"],
    problem: "Exploratory testing finds the bugs scripts miss, but it's manual, hard to repeat, and rarely turns into automated coverage.",
    solution:
      "Expose Playwright actions (navigate, click, fill, read DOM, screenshot) as MCP tools. An LLM agent plans a session from a short charter, explores the app through those tools, logs anything suspicious, and turns the useful paths into runnable Playwright tests.",
    flow: ["Charter", "Plan", "Explore via MCP", "Log issues", "Generate tests"],
    features: [
      "Playwright actions exposed as Model Context Protocol tools",
      "Agent plans and explores from a plain-language test charter",
      "Session log with steps, screenshots and suspected defects",
      "Converts useful paths into Playwright test files",
      "Human review before tests join a suite",
    ],
    stack: ["Python", "MCP", "Playwright", "LLM APIs", "LangGraph"],
    links: [{ label: "GitHub", href: null, icon: "github" }],
  },
  {
    id: "self-healing-locators",
    index: "L2",
    title: "Self-Healing Locator Agent",
    tagline: "When a UI test fails on a broken selector, an agent inspects the page, proposes a fixed locator and re-runs the step.",
    status: "concept",
    visual: "workflow",
    visualLabels: ["find", "act", "fail", "heal", "pass"],
    problem: "Small UI changes break locators, and a lot of automation time goes into fixing selectors instead of testing.",
    solution:
      "Catch locator failures in Robot Framework / Playwright, send the failing selector, the step's intent and a DOM snapshot to an LLM, rank candidate locators, retry with the best one, and record a suggested patch for a human to approve.",
    flow: ["Step fails", "Capture DOM", "LLM suggests", "Retry", "Patch for review"],
    features: [
      "Hooks into failed locator steps",
      "DOM snapshot + step intent sent to an LLM",
      "Ranks candidate locators and retries automatically",
      "Suggested patch logged for approval, never silently applied",
      "Report of healed vs. genuinely failing steps",
    ],
    stack: ["Python", "Robot Framework", "Playwright", "LLM APIs"],
    links: [{ label: "GitHub", href: null, icon: "github" }],
  },
  {
    id: "requirements-rag",
    index: "L3",
    title: "Requirements RAG Assistant",
    tagline: "Ask questions about requirements and user stories, and get grounded answers plus test ideas with the source passages attached.",
    status: "concept",
    visual: "rag",
    problem: "Testers dig through long requirement docs and scattered stories to work out expected behaviour and what to test.",
    solution:
      "Ingest requirement documents and user stories, chunk and embed them into a vector store, retrieve the relevant passages for a question, and have the LLM answer only from that context, citing sources and suggesting test scenarios.",
    flow: ["Ingest docs", "Chunk", "Embed", "Retrieve", "Answer + tests"],
    features: [
      "PDF / document ingestion and chunking",
      "Embeddings with FAISS or ChromaDB",
      "Answers grounded in retrieved passages, with citations",
      "Suggested test scenarios per answer",
      "Streamlit interface",
    ],
    stack: ["Python", "LangChain", "FAISS / ChromaDB", "LLM APIs", "Streamlit"],
    links: [{ label: "GitHub", href: null, icon: "github" }],
  },
  {
    id: "defect-triage",
    index: "L4",
    title: "Predictive Defect Triage",
    tagline: "A model that reads new bug reports, predicts severity and the likely component, and flags reports that look unusual.",
    status: "concept",
    visual: "fraud",
    problem: "Triage meetings spend time sorting bugs by hand, and high-risk defects can sit unnoticed in a long queue.",
    solution:
      "Train a text classifier on past bug reports (title, description, steps) to predict severity and component, use anomaly detection to flag reports unlike anything seen before, and show the words that drove each prediction.",
    flow: ["Bug report", "Features", "Classify", "Flag outliers", "Explain"],
    features: [
      "Severity and component prediction from report text",
      "Anomaly detection for unusual reports",
      "Explanations showing which terms drove each prediction",
      "Simple API that a Jira workflow could call",
    ],
    stack: ["Python", "Scikit-learn", "Pandas", "FastAPI"],
    links: [{ label: "GitHub", href: null, icon: "github" }],
  },
];

export type JourneyKind = "education" | "experience" | "learning" | "milestone" | "certification";

export const journey: {
  period: string;
  kind: JourneyKind;
  title: string;
  org: string;
  body: string;
}[] = [
  {
    period: "Feb 2025 – Present",
    kind: "experience",
    title: "QA Automation Tester",
    org: "Cognizant Technology Solutions",
    body: "Test design and regression for Pega applications. Built an agent to migrate Java Selenium scripts to Robot Framework + Playwright, set up Azure DevOps regression pipelines, and use LLMs to generate automated tests from manual cases. Jira and Zephyr for stories and test cycles.",
  },
  {
    period: "Ongoing",
    kind: "learning",
    title: "AI engineering, after hours",
    org: "Self-directed",
    body: "LLMs, AI agents, Model Context Protocol and computer vision, aimed at intelligent QA: autonomous test agents, prompt-driven test generation and predictive defect workflows.",
  },
  {
    period: "B.Tech research",
    kind: "milestone",
    title: "Scopus-indexed research paper",
    org: "Road accident detection with SVM and YOLOv8",
    body: "Published a comparative computer-vision study on predicting crash severity. The paper is indexed in Scopus.",
  },
  {
    period: "Jun – Jul 2024",
    kind: "experience",
    title: "Web Developer Intern",
    org: "DataCrushAnalytics",
    body: "Designed, built and maintained a client web application with Java, Python and SQL, working with cross-functional teams and following code-review and testing practices.",
  },
  {
    period: "Dec 2021 – May 2025",
    kind: "education",
    title: "B.Tech, Computer Science & Engineering",
    org: "Pimpri Chinchwad College of Engineering, Pune",
    body: "CGPA 7.29 / 10.",
  },
  {
    period: "Certifications",
    kind: "certification",
    title: "Selenium with Java, Cucumber & Frameworks",
    org: "Also: C++ from basics to advanced",
    body: "Foundations for the Java + Selenium + BDD automation I use at work.",
  },
];

/** Words in the scrolling band under the hero. */
export const marquee = ["Test Automation", "AI Agents", "Playwright", "LLMs", "Robot Framework", "Model Context Protocol", "Selenium", "Computer Vision", "Azure DevOps"];

export const contact = {
  headline: ["Have an idea?", "Let's build something", "intelligent."],
  sub: "QA and automation roles, a test suite that needs rescuing, or an AI experiment worth trying. My inbox is open.",
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "AI Lab", href: "#lab" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

/** Helpers: treat [PLACEHOLDER] values as "not set yet". */
export const isPlaceholder = (v: string | null | undefined) => !v || /^\[.*\]$/.test(v.trim());
export const mailto = () => (isPlaceholder(site.email) ? "#contact" : `mailto:${site.email}`);
