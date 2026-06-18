export interface SkillCategory {
  name: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    name: "Offensive / AppSec",
    skills: [
      "OWASP Top 10",
      "Web application review",
      "Content discovery",
      "Security principles",
      "Browser DevTools",
    ],
  },
  {
    name: "Defensive / SOC",
    skills: [
      "SIEM fundamentals",
      "IDS (Snort)",
      "Log analysis",
      "Firewall configuration",
      "Windows & Linux firewalls",
    ],
  },
  {
    name: "Malware / DFIR",
    skills: ["CAPA", "REMnux", "FlareVM", "Static analysis basics"],
  },
  {
    name: "Tools & Platforms",
    skills: [
      "TryHackMe",
      "Linux CLI",
      "Windows administration",
      "Network fundamentals",
    ],
  },
];
