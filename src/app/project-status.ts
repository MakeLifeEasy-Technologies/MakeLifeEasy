const productStoreTargetDate = "16 December 2026";

export const productStoreProject = {
  name: "ProductStore TN",
  status: "In progress",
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
  status: "In progress",
  phase: "Prototype development",
  architectName: "Kavin Dharmalingam",
  architectRole: "Solution Architect — DomainBridge AI",
  architectSummary:
    "Contributes to the solution architecture, technical structure, and implementation approach.",
  delivery: "Delivery target: Not set",
} as const;
