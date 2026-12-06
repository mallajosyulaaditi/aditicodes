/**
 * PROJECTS — edit, add or remove entries.
 *
 * - `slug` becomes the URL: /projects/<slug>. All projects get the same page layout and equal weight.
 * - `images`: put files in /public/images/projects/ and list them, e.g. ["/images/projects/skill-gap-1.png"].
 *   With no images, an illustrative plate is drawn (and captioned as illustrative).
 * - `github` / `demo`: `null` shows a labelled "pending" state, never a broken link.
 * - `outcomes`: only verified results. Leave the array empty until you have them.
 * - To add a project, copy the TEMPLATE at the bottom, fill it in and add it to `projects`.
 */

export type PlateKind = "lens" | "graph" | "seats" | "grid";

export type Project = {
  slug: string;
  title: string;
  shortTitle?: string;
  year: string;
  status?: "In progress" | "Completed";
  category: string;
  summary: string;
  problem: string;
  approach: string[];
  stack: string[];
  outcomes: string[];
  github: string | null;
  demo: string | null;
  images: { src: string; alt: string }[];
  plate: PlateKind;
  /** short label shown on the home page, e.g. "AI · Research" */
  discipline: string;
  /** what you personally did. `null` shows an editable placeholder on the case study. */
  role: string | null;
  /** the end-to-end flow, step by step: drawn as a diagram on the case study */
  workflow: string[];
  /** each project's own colour identity on the home page and its case study */
  tint: "lavender" | "sky" | "blush";
  /** optional extra research material shown on the project page (architecture figure, explainability, status) */
  extras?: "dfu-research";
};

export const projects: Project[] = [
  {
    slug: "dfu-assessment",
    title: "AI-Assisted Diabetic Foot Ulcer Assessment",
    shortTitle: "Diabetic Foot Ulcer Assessment",
    year: "2026 – present",
    status: "In progress",
    category: "Deep learning · Computer vision",
    discipline: "AI · Research",
    role: null, // TODO: describe your role and contribution, e.g. "Research lead: literature review, architecture design, …"
    workflow: [
      "RGB wound image (clinical risk factors: exploring)",
      "EfficientNetV2-S + Swin-T backbones",
      "Shared 2560-d embedding",
      "Pathology head and Wagner grade head",
      "Explanations: Grad-CAM, SHAP (exploring)",
    ],
    tint: "lavender",
    summary:
      "A deep learning framework that reads a diabetic foot ulcer image and answers two clinical questions at once: what is happening in the wound, and how severe it is.",
    problem:
      "DFU assessment needs two answers at once: what is happening in the wound (infection, ischaemia, both or neither) and how severe it is (Wagner grade). Public datasets label these differently, and clinicians need to see why a model decides what it does.",
    approach: [
      "Hybrid backbone: EfficientNetV2-S (CNN) and Swin Transformer (Tiny) feeding a shared 2560-dimensional embedding.",
      "Task-specific heads for pathology (DFUC2021 classes) and Wagner grades 0–4.",
      "Proposed cross-dataset representation alignment, extending the DFU-SIAM approach (IEEE Access, 2023).",
      "Exploring Grad-CAM, SHAP and MedSAM segmentation for interpretable, region-aware outputs.",
    ],
    stack: ["Python", "Deep Learning", "EfficientNetV2-S", "Swin Transformer", "Grad-CAM", "SHAP", "MedSAM"],
    outcomes: [],
    github: "https://github.com/mallajosyulaaditi/DFU",
    demo: "https://dfu-theta.vercel.app",
    images: [],
    plate: "lens",
    extras: "dfu-research",
  },
  {
    slug: "skill-gap-analyser",
    title: "Skill Gap Analyser & Learning Path Generator",
    shortTitle: "Skill Gap Analyser",
    year: "—", // TODO: add the year
    status: "Completed",
    category: "AI recommendation system · Data analysis",
    discipline: "AI · Recommendation systems",
    role: null, // TODO: describe your role and contribution
    workflow: [
      "User skill profile and target role",
      "Gap analysis against the role",
      "Personalised learning-path engine",
      "Course and certification recommendations",
      "Skill-gap visualisation",
    ],
    tint: "sky",
    summary:
      "Tell it the role you want. It works out exactly which skills you’re missing, then builds a step-by-step path to close the gap.",
    problem:
      "People aiming for a new role rarely know exactly which skills they’re missing, or what order to learn them in. Generic course lists don’t account for what someone already knows.",
    approach: [
      "Analyses user skill profiles to identify competency gaps for targeted career roles.",
      "A personalised learning-path engine generates adaptive, step-by-step roadmaps from each user’s strengths, weaknesses and goals.",
      "A recommendation system curates relevant courses, certifications and resources.",
      "Architecture designed to support multiple career domains, with instant skill-gap visualisation.",
    ],
    stack: ["Python", "Recommendation systems", "Data analysis"], // TODO: confirm the exact stack
    outcomes: [],
    github: null, // not on GitHub: shows "Not public"
    demo: null,
    images: [],
    plate: "graph",
  },
  {
    slug: "movie-booking-system",
    title: "Movie Booking System",
    year: "2025",
    status: "Completed",
    category: "Full-stack web application",
    discipline: "Full-stack development",
    role: null, // TODO: describe your role and contribution
    workflow: [
      "Sign up / log in (JWT)",
      "Browse films by city",
      "Pick a show and seats",
      "Add food to the cart",
      "Pay (simulated card / UPI)",
      "Ticket emailed and saved to history",
    ],
    tint: "blush",
    summary:
      "A complete ticket-booking platform built end to end: secure accounts, city-based discovery, interactive seat maps, a food cart, payments and tickets delivered by email.",
    problem:
      "Build a complete, realistic booking flow end to end, from authentication and discovery to seat selection, checkout and ticket delivery.",
    approach: [
      "JWT-based authentication with sign-up, login, password recovery and change.",
      "City-based discovery with filtering and sorting by genre, language and title.",
      "Interactive seat selection, including reserved seating for female viewers.",
      "Food cart, simulated card and UPI payments (dummy QR), printable tickets with automated email delivery, and a booking-history profile.",
    ],
    stack: ["MongoDB", "Express.js", "React", "Node.js", "Redis", "JWT"],
    outcomes: [],
    github: null, // not on GitHub: shows "Not public"
    demo: null,
    images: [],
    plate: "seats",
  },
];

/*
TEMPLATE — copy into the array above:
  {
    slug: "my-project",
    title: "Project title",
    year: "2026",
    status: "Completed",
    category: "What kind of project",
    discipline: "Short label",
    role: "What you did",
    workflow: ["Step", "Step"],
    tint: "sky",
    summary: "One or two sentences.",
    problem: "What problem it solves.",
    approach: ["Step or decision", "Another"],
    stack: ["Tech", "Tech"],
    outcomes: [],
    github: "https://github.com/...",
    demo: null,
    images: [{ src: "/images/projects/my-project.png", alt: "Describe the screenshot" }],
    plate: "grid",
  },
*/

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
