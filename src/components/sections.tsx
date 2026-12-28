import type { ReactNode } from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import { JoinButton, Label } from "./ui";
import { images, type ImageName } from "@/assets/images";

export function PageHero({ section, image, title, accent, children, recruitment = false }: {
  section: string;
  image: Extract<ImageName, "headquarters" | "skyline" | "lounge" | "access">;
  title: string;
  accent: string;
  children: ReactNode;
  recruitment?: boolean;
}) {
  return (
    <section className={`page-hero page-${image}`}>
      <div className="page-scene">
        <Image fill src={images[image]} sizes="(max-width: 767px) 165vw, 100vw" quality={90} alt="" preload />
      </div>
      <div className="grid-texture" aria-hidden="true" />
      <div className="wrap">
        <Label>{section}</Label>
        <h1><span className="ink">{title}</span>{" "}<span className="ink ink-violet">{accent}</span></h1>
        <div className="page-lead">{children}</div>
        {recruitment && <JoinButton source="hero">Initiate recruitment</JoinButton>}
      </div>
    </section>
  );
}

export function Photo({ image, alt, caption }: { image: ImageName; alt: string; caption?: string }) {
  return (
    <figure className="photo reveal">
      <div className="photo-plate">
        <Image fill src={images[image]} sizes="(max-width: 900px) 95vw, (max-width: 1650px) 44vw, 740px" quality={90} alt={alt} />
      </div>
      {caption && <figcaption className="micro">{caption}</figcaption>}
      <span className="scope" aria-hidden="true" />
    </figure>
  );
}

export function Checklist({ items }: { items: string[] }) {
  return (
    <ul className="checklist">
      {items.map(item => <li key={item}><Check aria-hidden="true" />{item}</li>)}
    </ul>
  );
}

export function Closing({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <section className="closing">
      <Image src={images.horizon} quality={90} fill sizes="100vw" alt="" />
      <div className="wrap reveal">
        <h2>{title}</h2>
        {children && <div className="closing-copy">{children}</div>}
        <JoinButton source="closing" />
      </div>
    </section>
  );
}
