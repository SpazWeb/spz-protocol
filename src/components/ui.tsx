import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { discordInvite, type InviteLocation } from "@/lib/protocol";
import { images } from "@/assets/images";

export function Brand({ priority = false }: { priority?: boolean }) {
  return (
    <Image
      className="brand"
      src={images.spzProtocol}
      width={128}
      height={88}
      alt="SPZ Protocol"
      unoptimized
      preload={priority}
    />
  );
}

export function DiscordMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
      <path d="M20.3 4.37A19.8 19.8 0 0 0 15.43 2.86a14 14 0 0 0-.62 1.28 18.5 18.5 0 0 0-5.61 0c-.18-.4-.41-.89-.63-1.28A19.8 19.8 0 0 0 3.7 4.38C.62 8.94-.21 13.39.2 17.78a19.5 19.5 0 0 0 5.98 3.03 14 14 0 0 0 1.23-2.03 12.6 12.6 0 0 1-1.91-.92l.47-.36c3.67 1.7 7.94 1.7 12.06 0l.48.36a13 13 0 0 1-1.92.92c.35.71.77 1.39 1.23 2.03a19.48 19.48 0 0 0 5.98-3.03c.49-5.1-.85-9.51-3.5-13.41ZM8.09 15.1c-1.18 0-2.14-1.09-2.14-2.42 0-1.34.94-2.43 2.14-2.43 1.2 0 2.16 1.1 2.14 2.43 0 1.33-.95 2.42-2.14 2.42Zm7.83 0c-1.19 0-2.14-1.09-2.14-2.42 0-1.34.93-2.43 2.14-2.43 1.2 0 2.16 1.1 2.14 2.43 0 1.33-.95 2.42-2.14 2.42Z" />
    </svg>
  );
}

export function JoinButton({ source, children = "Join the Protocol" }: {
  source: InviteLocation;
  children?: ReactNode;
}) {
  return (
    <a className="button button-solid" href={discordInvite} target="_blank" rel="noopener noreferrer" data-invite={source}>
      <DiscordMark />{children}
    </a>
  );
}

export function PageButton({ href, children, primary = false }: {
  href: string;
  children: ReactNode;
  primary?: boolean;
}) {
  return (
    <Link href={href} className={`button ${primary ? "button-solid" : "button-outline"}`}>
      {children}<ArrowRight aria-hidden="true" />
    </Link>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link className="text-link" href={href}>{children}<ArrowRight aria-hidden="true" /></Link>;
}

export function Slashes() {
  return <span className="slashes" aria-hidden="true"><i /><i /><i /></span>;
}

export function Label({ children }: { children: ReactNode }) {
  return <div className="label"><Slashes />{children}</div>;
}

export function Index({ index }: { index: number }) {
  return <span className="index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>;
}
