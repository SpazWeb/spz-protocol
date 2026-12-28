import {
  CalendarClock, Clapperboard, Gamepad2, HeartHandshake, MessagesSquare, Mic,
  Monitor, Orbit, ScanFace, Sparkles, Trophy, Users, UsersRound, Waypoints,
} from "lucide-react";

export const values = [
  { Icon: UsersRound, title: "Brotherhood", text: "Gaming is better when you’re surrounded by people you enjoy spending time with." },
  { Icon: CalendarClock, title: "Flexibility", text: "Real life comes first. Members play when their schedules allow." },
  { Icon: Waypoints, title: "Teamwork", text: "Casual or competitive, cooperation and mutual respect matter." },
  { Icon: HeartHandshake, title: "Belonging", text: "SPZ is about building genuine friendships, not simply collecting gamer tags." },
];

export const operations = [
  {
    id: "warfare" as const,
    title: "Call of Duty",
    alt: "A close-up of the masked operator in Call of Duty: Modern Warfare II",
    platforms: "PC · PlayStation · Xbox",
    preview: "Coordinated multiplayer or a few casual matches with friends.",
    description: "From coordinated multiplayer sessions to casual matches with friends, Call of Duty is one of the primary gaming interests within SPZ PROTOCOL.",
    compatibility: "Crossplay options depend on the title, mode, and platform settings.",
  },
  {
    id: "armistice" as const,
    title: "Warframe",
    alt: "Armored Warframes stand together against a glowing blue backdrop",
    platforms: "PC · PlayStation · Xbox · Switch",
    preview: "Squad up for cooperative missions, new builds, and shared progression.",
    description: "Cooperative missions, progression, character builds, and squad-based gameplay. SPZ welcomes players interested in exploring the game together, sharing knowledge, and helping each other progress.",
    compatibility: "Enable Cross Platform Play in Warframe to join squads across systems.",
  },
  {
    id: "exile" as const,
    title: "Path of Exile 2",
    alt: "A towering armored figure beneath a stormy sky in Path of Exile 2",
    platforms: "PC · PS5 · Xbox Series X|S",
    preview: "Experiment with builds and take on difficult bosses together.",
    description: "Character progression, build experimentation, boss encounters, and cooperative gameplay. Bring a build you’re fine-tuning or start a new character alongside another exile.",
    compatibility: "Crossplay is supported. Choose the same league as your party before you start.",
  },
];

export const activities = [
  {
    id: "game-nights", Icon: Gamepad2, title: "Game nights",
    text: "Organized gaming sessions where members can gather, play together, and meet someone new. A good place to jump in for your first match with SPZ.",
  },
  {
    id: "movie-nights", Icon: Clapperboard, title: "Movie nights",
    text: "A relaxed chance to watch a movie together, trade recommendations, and socialize without having to load into a game.",
  },
  {
    id: "community-events", Icon: Sparkles, title: "Community events",
    text: "Special events, seasonal activities, and group experiences shaped by the interests and ideas of our founding members.",
  },
  {
    id: "tournaments", Icon: Trophy, title: "Friendly tournaments",
    text: "Friendly competition for members who want a challenge. Tournaments will only be organized when there’s enough interest and participation.",
  },
  {
    id: "open-sessions", Icon: Orbit, title: "Open gaming sessions",
    text: "Informal sessions whenever members are available. Drop a message in Discord, see who’s free, and decide what to play together.",
  },
] as const;

export const eligibility = [
  { Icon: ScanFace, label: "Minimum age", value: "21+" },
  { Icon: MessagesSquare, label: "Discord", value: "Required" },
  { Icon: Mic, label: "Microphone", value: "Required" },
  { Icon: Monitor, label: "Platforms", value: "PC and console" },
  { Icon: Users, label: "Attitude", value: "Respectful and cooperative" },
  { Icon: CalendarClock, label: "Availability", value: "Flexible" },
];

export const stages = [
  { title: "Access", text: "Join the official SPZ PROTOCOL Discord server. This is where you can meet us and ask questions before applying." },
  { title: "Onboarding", text: "Read the rules, community guidelines, and membership expectations. Complete the membership application through Discord." },
  { title: "Probation", text: "Approved recruits receive probationary membership for 30 days. The clock starts after application approval, not when you join Discord." },
  { title: "Clearance", text: "Leadership reviews your participation, communication, and cultural fit. This is also your time to decide if SPZ feels right for you." },
  { title: "Full membership", text: "Successful recruits receive full membership status and become part of the SPZ PROTOCOL community." },
];
