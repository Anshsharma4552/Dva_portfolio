const base = import.meta.env.BASE_URL

export const contactInfo = {
  email: "anshsharma2463@gmail.com",
  phone: "9870648533",
  linkedin: "http://linkedin.com/in/ansh-sharma-1090b7323/",
  github: "https://github.com/Anshsharma4552",
  resume: `${base}Resume-Ansh%20Sharma%20(2).pdf`,
}

export const profileInfo = {
  name: "Ansh Sharma",
  username: "Anshsharma4552",
  avatar: "https://github.com/Anshsharma4552.png",
  bio: "Software & data-focused builder interested in dashboards, data analysis, and modern web apps (React/Node).",
  location: "",
}

export const skills = [
  "Chart.js",
  "Creativity",
  "Critical Thinking",
  "CSS",
  "Data Structure",
  "Express JS",
  "Figma",
  "HTML",
  "JavaScript",
  "MySQL",
  "Node.js",
  "Pandas",
  "Prisma ORM",
  "Python",
  "React",
  "Tailwind",
  "TypeScript",
]

const projects = [
  {
    name: "Egypt Real Estate Analyzer (Undervalued Micro‑Markets)",
    description:
      "Data analysis + clustering to detect undervalued micro-markets in real estate listings, backed by statistical validation and a Tableau dashboard.",
    image: `${base}DVACapstone.png`,
    tags: ["Python", "Pandas", "Scikit-learn", "Tableau"],
    github: "https://github.com/viveeeeek13/SectionE_G-5_Egypt-RealEstateAnalyzer",
    live: "https://public.tableau.com/app/profile/rahul.dwivedi6526/viz/DVACapstoneDashboard/Welcome",
  },
  {
    name: "DVA G-8 SectionE Dashboard",
    description:
      "Dashboard and analysis work for DVA capstone (Google Sheets + visuals).",
    image: `${base}DVA_G8_Dashboard.png`,
    tags: ["Google Sheets", "Data Analytics", "Dashboard"],
    github: "https://github.com/Mystic-commits/DVA_G-8_SectionE",
    live: "https://docs.google.com/spreadsheets/d/1LJzwQDHDryfB2fHoO6e1-LcW623iKtUAVTmNJHsEISA/edit?gid=677434018#gid=677434018",
  },
]

export default projects
