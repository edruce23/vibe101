export interface Certification {
  title: string;
  issuer: string;
  issued: string;
  expires: string;
  url: string;
}

export const certifications: Certification[] = [
  {
    title: "Cyber Security 101 Certificate",
    issuer: "TryHackMe",
    issued: "Jan 2026",
    expires: "Jan 2029",
    url: "https://tryhackme.com/certificate/THM-DKHVQE5IK9",
  },
  {
    title: "Advent of Cyber 2025",
    issuer: "TryHackMe",
    issued: "Dec 2025",
    expires: "Dec 2035",
    url: "https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-274KR8DMOP.pdf",
  },
  {
    title: "Pre Security Certificate",
    issuer: "TryHackMe",
    issued: "Dec 2025",
    expires: "Dec 2028",
    url: "https://tryhackme.com/certificate/THM-7DLLSCVQO7",
  },
];
