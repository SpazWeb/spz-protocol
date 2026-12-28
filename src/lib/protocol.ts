export const discordInvite = "https://discord.gg/yvweNeHUA6";

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/organization", label: "The Organization" },
  { href: "/operations", label: "Operations" },
  { href: "/activities", label: "Activities" },
  { href: "/recruitment", label: "Recruitment" },
] as const;

export type PagePath = (typeof navigation)[number]["href"];

// The only conversion dimensions accepted by the counter endpoint.
export const inviteLocations = [
  "navigation", "hero", "operation", "events", "process", "faq", "closing", "footer", "contact",
] as const;
export type InviteLocation = (typeof inviteLocations)[number];
