import access from "./access.webp";
import armistice from "./armistice.webp";
import briefing from "./briefing.webp";
import exile from "./exile.webp";
import headquarters from "./headquarters.webp";
import horizon from "./horizon.webp";
import icon from "./icon.webp";
import lounge from "./lounge.webp";
import player from "./player.webp";
import skyline from "./skyline.webp";
import spzProtocol from "./spz-protocol.webp";
import squad from "./squad.webp";
import warfare from "./warfare.webp";

// Images imported by the site. Replace a file (same name) to swap artwork.
export const images = {
  access,
  armistice,
  briefing,
  exile,
  headquarters,
  horizon,
  icon,
  lounge,
  player,
  skyline,
  spzProtocol,
  squad,
  warfare,
};

export type ImageName = keyof typeof images;
