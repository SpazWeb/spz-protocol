import type { activities } from "./content";

export type CommunityEvent = {
  id: string;
  title: string;
  category: (typeof activities)[number]["title"];
  startsAt: string; // ISO 8601 with time and offset
  endsAt?: string;
  game?: string;
  description: string;
  discordUrl: `https://discord.com/${string}` | `https://discord.gg/${string}`;
  status: "Scheduled" | "RSVP open" | "Full" | "Postponed" | "Cancelled";
};

// Only publish confirmed events. Ended events automatically drop off the list.
export const communityEvents: CommunityEvent[] = [];

export function upcomingEvents(now = Date.now()) {
  return communityEvents
    .filter(event => Date.parse(event.endsAt ?? event.startsAt) >= now && Number.isFinite(Date.parse(event.startsAt)))
    .sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt));
}
