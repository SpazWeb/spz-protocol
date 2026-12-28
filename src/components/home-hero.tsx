import Image from "next/image";
import { ChevronsDown, Gamepad2, Headset, IdCard, ShieldCheck, UsersRound } from "lucide-react";
import { recruitmentOpen } from "@/lib/site";
import { JoinButton, Label, PageButton } from "./ui";
import { images } from "@/assets/images";

const statusFields = [
  { Icon: ShieldCheck, label: "Organization", value: "SPZ Protocol" },
  { Icon: UsersRound, label: "Recruitment", value: recruitmentOpen ? "Open" : "Paused", signal: true },
  { Icon: IdCard, label: "Minimum age", value: "21+" },
  { Icon: Gamepad2, label: "Platforms", value: "Cross-platform" },
  { Icon: Headset, label: "Communication", value: "Discord required" },
];

function Status() {
  return (
    <div className="status-frame">
      <dl className="status" aria-label="Operational status">
        {statusFields.map(({ Icon, label, value, signal }) => (
          <div className="status-entry" key={label}>
            <dt><Icon aria-hidden="true" />{label}</dt>
            <dd className={signal ? (recruitmentOpen ? "available" : "paused") : undefined}>
              {signal && <span className="status-led" aria-hidden="true" />}{value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function HomeHero() {
  return (
    <section className="home-hero" aria-labelledby="headline">
      <div className="hero-scene">
        <Image src={images.squad} alt="A squad wearing the SPZ Protocol insignia looks out over a violet-lit futuristic city" fill preload quality={95} sizes="(max-width: 767px) 199vw, (max-width: 1023px) 133vw, 100vw" />
        <div className="grid-texture" aria-hidden="true" />
        <div className="particles" aria-hidden="true" />
      </div>
      <div className="edge-guide guide-left" aria-hidden="true" />
      <div className="edge-guide guide-right" aria-hidden="true" />
      <div className="wrap hero-inner">
        <div className="hero-main">
          <Label>21+ Cross-platform gaming community</Label>
          <h1 id="headline"><span className="ink">More than a game.</span>{" "}<span className="ink ink-violet">A place to belong.</span></h1>
          <div className="hero-copy">
            <p>Not another gaming group. Not another obligation.</p>
            <p>SPZ PROTOCOL is an adults-only gaming community built around teamwork, friendship, and the people behind the screen.</p>
          </div>
          <div className="hero-actions">
            <JoinButton source="hero" />
            <PageButton href="/organization">Discover the organization</PageButton>
          </div>
        </div>
        <Status />
        <div className="explore-line">
          <a className="micro" href="#introduction"><ChevronsDown aria-hidden="true" /> Scroll to explore</a>
        </div>
      </div>
    </section>
  );
}
