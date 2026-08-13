export const BUILDER_TITLES = [
  "THE SHIPPER",
  "THE ARCHITECT",
  "THE BUILDER",
  "THE MAKER",
  "THE OPERATOR",
  "THE VISIONARY",
  "THE EXPERIMENTER",
  "THE PIXEL PUSHER",
  "THE PROBLEM SOLVER",
  "THE SYSTEM BUILDER",
  "THE HACKER",
  "THE CREATOR"
];

export function getBuilderTitleForRole(role: string): string {
  const normalizedRole = role.toLowerCase();
  
  if (normalizedRole.includes("full stack") || normalizedRole.includes("fullstack")) return "THE SHIPPER";
  if (normalizedRole.includes("ai") || normalizedRole.includes("ml") || normalizedRole.includes("machine learning")) return "THE TRAINER";
  if (normalizedRole.includes("frontend") || normalizedRole.includes("ui") || normalizedRole.includes("ux")) return "THE PIXEL PUSHER";
  if (normalizedRole.includes("backend") || normalizedRole.includes("api") || normalizedRole.includes("data")) return "THE ARCHITECT";
  if (normalizedRole.includes("devops") || normalizedRole.includes("infra") || normalizedRole.includes("cloud")) return "THE OPERATOR";
  if (normalizedRole.includes("design") || normalizedRole.includes("creative")) return "THE VISIONARY";
  if (normalizedRole.includes("product") || normalizedRole.includes("manager")) return "THE STRATEGIST";
  if (normalizedRole.includes("founder") || normalizedRole.includes("ceo")) return "THE MAKER";
  if (normalizedRole.includes("sec") || normalizedRole.includes("hacker")) return "THE HACKER";

  if (!role) return "THE BUILDER";

  // Pick a random one based on string length to be deterministic for the same string
  const index = role.length % BUILDER_TITLES.length;
  return BUILDER_TITLES[index] || "THE BUILDER";
}
