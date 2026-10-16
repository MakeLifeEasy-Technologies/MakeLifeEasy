const productStoreTargetDate = "16 December 2026";

export const productStoreProject = {
  name: "Product Store TN",
  status: "In development",
  phase: "Product development",
  leadName: "Aravindh Raam Maharajan",
  leadRole: "Founder, CEO & CTO",
  leadFocus: "Project lead · Full-stack product engineering",
  delivery: `Estimated MVP prototype delivery: ${productStoreTargetDate}`,
  targetDate: productStoreTargetDate,
  researchCohort: {
    sellers: 6,
    sellersPerTier: 2,
    shoppers: 15,
    shoppersPerTier: 5,
    total: 21,
  },
  mentorName: "Subash R.",
  mentorProfile:
    "https://scholar.google.com/citations?user=LxUecAEAAAAJ&hl=en",
} as const;

export const domainBridgeProject = {
  name: "DomainBridge AI",
  status: "In development",
  phase: "Prototype development",
  architectName: "Arun Pandian J",
  architectRole: "Solution Architect — Bridge AI",
  architectSummary:
    "Contributes to the solution architecture, technical structure, and implementation approach.",
  delivery: "Delivery target: Not set",
  portrait: "/images/arun-pandian-solution-architect.jpeg",
} as const;
