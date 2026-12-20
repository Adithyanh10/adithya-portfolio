export const portfolioConfig = {
  site: {
    url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com",
  },
  personal: {
    name: "ADITHYA N H",
    title: "Software Developer / AI/ML Engineer",
    introduction:
      "Building intelligent solutions and meaningful digital experiences through software engineering, artificial intelligence and machine learning.",
    email: "adithyanh10@gmail.com",
    github: "https://github.com/Adithyanh10",
    linkedin: "https://www.linkedin.com/in/adithya-n-h-01556229b",
  },
  education: {
    institution: "REVA University",
    location: "Bengaluru",
    degree: "B.Tech",
    program: "Computer Science and Engineering",
    specialization: "Artificial Intelligence and Machine Learning",
    period: "2023-2027",
    cgpa: "8.75 (current)",
    previous: [
      { institution: "Expert PU College", location: "Valalchil, Mangaluru", program: "Pre-University (PU)", result: "91.33%", period: "2020-2021" },
      { institution: "Jnana Bharathi Vidya Mandira", location: "Chitradurga", program: "Secondary Education", detail: "State Board of Karnataka", result: "87.04%", period: "2009-2019" },
    ],
  },
  resume: { filePath: "/resume/ADITHYA_N_H%20RESUME.pdf" },
  contact: { formEndpoint: process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "/api/contact" },
  social: {
    github: "https://github.com/Adithyanh10",
    linkedin: "https://www.linkedin.com/in/adithya-n-h-01556229b",
    email: "adithyanh10@gmail.com",
  },
  avatar: { modelPath: null as string | null },
} as const;

export type PortfolioConfig = typeof portfolioConfig;

