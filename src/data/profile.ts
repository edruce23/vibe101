export const profile = {
  name: "Syed Hafizuddin Al-Idrus",
  firstName: "Hafizuddin",
  headline: "Aspiring Junior Penetration Tester",
  location: "Greater Kuala Lumpur, Malaysia",
  tagline:
    "Building practical security skills through hands-on labs, TryHackMe rooms, and continuous learning.",
  linkedin: "https://www.linkedin.com/in/syed-hafizuddin-al-idrus",
  email: "hafizuddin@example.com",
  bio: [
    "I'm a cybersecurity enthusiast based in Greater Kuala Lumpur, actively working toward a Junior Penetration Tester role. My learning path combines offensive security fundamentals with defensive concepts so I can think like both an attacker and a defender.",
    "Through TryHackMe and self-directed labs, I've been exploring web application security, malware analysis, SIEM operations, and network defense. I document what I learn through projects and blog posts to reinforce my understanding and share my progress.",
    "I'm currently focused on completing the Cybersecurity 101 learning path and deepening my skills in web app review, content discovery, and OWASP Top 10 vulnerabilities.",
  ],
  currentlyLearning: [
    "TryHackMe Cybersecurity 101 path",
    "OWASP Top 10 — application design flaws",
    "Web application manual review with browser DevTools",
    "Malware analysis with CAPA, REMnux, and FlareVM",
  ],
  experience: [
    {
      title: "Your Role Title",
      company: "Company Name",
      period: "Start — Present",
      description:
        "Add your work experience here. Describe your responsibilities and any security-related tasks.",
    },
  ],
  education: [
    {
      degree: "Your Degree / Certification",
      institution: "Institution Name",
      period: "Year — Year",
      description: "Add your education details here.",
    },
  ],
} as const;
