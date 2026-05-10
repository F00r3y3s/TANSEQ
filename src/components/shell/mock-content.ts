export const sampleChallenges = [
  {
    companyLabel: "Emirates Schools Establishment",
    meta: ["3 matches", "124 views", "UAE"],
    sectorLabel: "Public Schools (K-12)",
    sectorTone: "gold" as const,
    statusLabel: "Solved",
    statusTone: "green" as const,
    summary:
      "Attendance risk signals arrive too late for school teams to coordinate family outreach and student support.",
    title: "Absenteeism Prediction in Public Schools",
  },
  {
    anonymous: true,
    meta: ["1 match", "89 views", "UAE"],
    sectorLabel: "Universities & HE",
    sectorTone: "blue" as const,
    statusLabel: "Open",
    statusTone: "red" as const,
    summary:
      "Advisors need earlier signals when first-year learners show academic, wellbeing, or belonging risks.",
    title: "First-Year Dropout Risk",
  },
  {
    companyLabel: "Technology Innovation Institute",
    meta: ["2 matches", "201 views", "UAE"],
    sectorLabel: "Research Institutions",
    sectorTone: "teal" as const,
    statusLabel: "Solved",
    statusTone: "green" as const,
    summary:
      "Research teams need a clearer path from promising outputs to pilots, partner validation, and adoption.",
    title: "Research Translation Visibility",
  },
  {
    anonymous: true,
    meta: ["0 matches", "56 views", "UAE"],
    sectorLabel: "Foundations & NGOs",
    sectorTone: "teal" as const,
    statusLabel: "Open",
    statusTone: "red" as const,
    summary:
      "Grant-funded education programs need shared evidence measures without exposing sensitive beneficiary data.",
    title: "Outcome Evidence Across Education Grants",
  },
] as const;

export const sampleSolutions = [
  {
    engagementLabel: "3 matches",
    publicationLabel: "Free Solution",
    publicationTone: "green" as const,
    regionLabel: "Global · TechSolutions UAE",
    sectorLabel: "Public Schools (K-12)",
    sectorTone: "gold" as const,
    summary:
      "Combines attendance, timetable, transport, and case-note signals with counselor workflows for early intervention.",
    title: "Predictive Absenteeism Dashboard",
    votes: 47,
  },
  {
    engagementLabel: "2 matches",
    publicationLabel: "Paid Solution",
    publicationTone: "gold" as const,
    regionLabel: "UAE Market · Khalifa University",
    sectorLabel: "Universities & HE",
    sectorTone: "blue" as const,
    summary:
      "Uses academic, engagement, and advising data to prioritize outreach and measure which interventions improve persistence.",
    title: "First-Year Success Triage",
    votes: 31,
  },
  {
    engagementLabel: "1 match",
    publicationLabel: "Free Solution",
    publicationTone: "green" as const,
    regionLabel: "GCC · TII Labs",
    sectorLabel: "Research Institutions",
    sectorTone: "teal" as const,
    summary:
      "Creates partner matching, evidence packaging, and IP disclosure workflows for research commercialization teams.",
    title: "Research Translation Hub",
    votes: 88,
  },
] as const;

export const sectorProgress = [
  { count: "386", label: "Public Schools", width: "85%" },
  { count: "241", label: "Universities & HE", width: "55%" },
  { count: "198", label: "EdTech Providers", width: "43%" },
  { count: "172", label: "Research Institutions", width: "38%" },
] as const;

export const activityFeed = [
  {
    color: "var(--gold)",
    meta: "5 min · Anonymous",
    text: "Company joined — Finance",
  },
  {
    color: "var(--green)",
    meta: "12 min · ESE",
    text: "Solution posted — Public Schools",
  },
  {
    color: "var(--blue)",
    meta: "18 min · AI discovery",
    text: "AI scenario — Public browsing session",
  },
] as const;
