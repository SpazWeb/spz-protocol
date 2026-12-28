import type { Metadata } from "next";
import type { PagePath } from "./protocol";
import { images, type ImageName } from "@/assets/images";

function httpsLink(value?: string) {
  if (!value || !URL.canParse(value)) return undefined;
  const url = new URL(value);
  return url.protocol === "https:" ? url.href : undefined;
}

// Recruitment availability is an SPZ decision, independent of Discord presence.
// The launch brief invites founding members. Set RECRUITMENT_OPEN=false to pause.
export const recruitmentOpen = (process.env.RECRUITMENT_OPEN ?? "true") === "true";
export const feePolicy = process.env.MEMBERSHIP_FEE_POLICY?.trim();
export const social = {
  youtube: httpsLink(process.env.YOUTUBE_URL),
  tiktok: httpsLink(process.env.TIKTOK_URL),
};

export const siteUrl = httpsLink(process.env.SITE_URL);
export const description = "Join SPZ PROTOCOL, an adults-only gaming community built around friendship, teamwork, flexible gaming, and cross-platform experiences.";

export function pageMetadata(path: PagePath, title: string, summary: string, art: ImageName): Metadata {
  const absoluteTitle = path === "/" ? title : `${title} | SPZ PROTOCOL`;
  const url = siteUrl ? new URL(path, siteUrl) : undefined;
  const preview = url ? [new URL(images[art].src, url)] : undefined;
  return {
    title: absoluteTitle,
    description: summary,
    alternates: url ? { canonical: url } : undefined,
    openGraph: { type: "website", siteName: "SPZ PROTOCOL", title: absoluteTitle, description: summary, url, images: preview },
    twitter: { card: "summary_large_image", title: absoluteTitle, description: summary, images: preview },
  };
}
