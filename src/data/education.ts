import type { AwardItem, EducationItem } from "@/types/portfolio";

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Nehru College of Engineering and Research Centre",
    location: "Kerala, India",
    period: "Aug 2021 – Jun 2023",
    score: "CGPA: 7.86",
  },
];

export const AWARDS_AND_CERTIFICATIONS: AwardItem[] = [
  {
    title: "Employee of the Month (Awarded Twice)",
    issuer: "Cookee Apps LLP",
    note: "Recognized for consistent delivery and ownership across production projects",
    kind: "award",
  },
  {
    title: "Database Management System",
    issuer: "NPTEL, IIT Kharagpur",
    kind: "certification",
  },
  {
    title: "Operating System Fundamentals",
    issuer: "NPTEL, IIT Kharagpur",
    kind: "certification",
  },
  {
    title: "The Joy of Computing using Python",
    issuer: "NPTEL, IIT Madras",
    kind: "certification",
  },
];
