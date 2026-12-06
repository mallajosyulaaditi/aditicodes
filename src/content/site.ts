/**
 * SITE CONTENT — edit freely.
 * Every biographical fact on the site comes from this folder (src/content).
 * A link set to `null` renders as a labelled "pending" state instead of a dead link.
 */

export const site = {
  name: "Aditi Mallajosyula",
  firstName: "Aditi",
  lastName: "Mallajosyula",
  url: "https://aditi-mallajosyula.vercel.app", // TODO: replace with your real domain once deployed
  location: "Hyderabad, India",
  timezone: "Asia/Kolkata",
  coordinates: "17.385° N, 78.487° E",

  role: "Computer science undergraduate",
  positioning:
    "Computer science student in Hyderabad, working across artificial intelligence, research and full-stack software, and caring as much about how things feel as how they work.",
  metaDescription:
    "Aditi Mallajosyula is a B.Tech Computer Science student at KMIT, Hyderabad, working across AI and computer vision, research, recommendation systems and full-stack web development.",

  education: {
    degree: "B.Tech, Computer Science and Engineering",
    school: "Keshav Memorial Institute of Technology (KMIT)",
    years: "2024 – 2028 (expected)",
  },
  previousSchool: {
    name: "Delhi Public School, Nacharam",
    years: "2012 – 2024",
  },

  currently: "Designing a multi-task deep learning framework for diabetic foot ulcer assessment.",

  links: {
    email: "aditi.mallajosyula@gmail.com",
    github: "https://github.com/mallajosyulaaditi" as string | null,
    linkedin: "https://www.linkedin.com/in/aditimallajosyula/" as string | null,
    // The PDF in /public. Replace the file to update it. Note: it currently includes your phone number.
    resume: "/aditi-mallajosyula-resume.pdf" as string | null,
  },

  languages: ["English", "Telugu", "Hindi", "Marathi (basic)"],

  // Add a portrait to /public/images/about/ and set e.g. "/images/about/portrait.jpg"
  portrait: "/images/about/portrait.png" as string | null,
};

export const nav = [
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "Skills", href: "/#skills" },
  { label: "Beliefs", href: "/#beliefs" },
  { label: "Contact", href: "/#contact" },
];

/** ABOUT — who Aditi is. Kept short and personal; projects live in their own section. */
export const about = {
  // Written by Aditi.
  intro: "Hi, I’m Aditi, a Computer Science student at KMIT, Hyderabad.",
  paragraphs: [
    "I’ve always been interested in exploring different things, and computer science has given me a way to bring a lot of those interests together. I enjoy working across AI, machine learning, computer vision and software development, but I’m just as interested in the ideas and possibilities behind the technology.",
    "Over the past few years, I’ve found myself working on everything from application development to AI research, including a project exploring how machine learning can assist in diabetic foot ulcer assessment. I enjoy taking an idea, getting into the details, experimenting with different approaches and seeing where it leads.",
    "Outside of academics, I’m drawn to art, photography, fashion, dance and pretty much anything that gives me an opportunity to create. I’m also interested in business and entrepreneurship, particularly the process of turning an idea into something meaningful.",
    "I don’t really like sticking to one label or one area of interest. There’s a lot I want to learn, a lot I want to build, and plenty of things I haven’t tried yet.",
    "This is a little corner of the internet where all those interests come together.",
  ],
  notes: [
    { label: "Studying", value: "B.Tech Computer Science, KMIT · 2024 – 2028" },
    { label: "Drawn to", value: "AI · Computer vision · Research · Full-stack · Creative technology" },
    { label: "Based in", value: "Hyderabad, India" },
    { label: "Speaks", value: "English · Telugu · Hindi · Marathi (basic)" },
  ],
};
