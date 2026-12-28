import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronRight, Crosshair, Gamepad2 } from "lucide-react";
import { activities, operations, values } from "@/lib/content";
import { description, pageMetadata, recruitmentOpen } from "@/lib/site";
import { HomeHero } from "@/components/home-hero";
import { Checklist, Closing, Photo } from "@/components/sections";
import { Index, Label, PageButton, TextLink } from "@/components/ui";
import { images } from "@/assets/images";
import "./home.css";
import "./home-sections.css";

export const metadata = pageMetadata("/", "SPZ PROTOCOL | 21+ Cross-Platform Gaming Community", description, "squad");

function Introduction() {
  return (
    <section id="introduction" className="intro section-pad">
      <div className="wrap">
        <div className="split">
          <Photo image="briefing" alt="A team gathered around a blue holographic table in a command room" caption="SPZ // Command center" />
          <div className="reveal">
            <Label>The organization</Label>
            <h2>A different kind of gaming community.</h2>
            <div className="prose">
              <p>Life gets busy. Work, family, responsibilities, and unexpected changes are part of everyday life. We understand that gaming schedules aren’t always predictable.</p>
              <p>You don’t need to be online every day. You don’t need to play one specific game. You don’t need to sacrifice real life to belong here.</p>
              <p><strong>What matters is the people you play with and the connections you build.</strong></p>
            </div>
            <TextLink href="/organization">Behind the Protocol</TextLink>
          </div>
        </div>
        <div className="principles reveal" role="group" aria-label="Community philosophy">
          {values.map(({ Icon, title, text }, index) => (
            <article key={title}>
              <div><Icon aria-hidden="true" /><Index index={index} /></div>
              <h3>{title}</h3><p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedGames() {
  return (
    <section className="features section-pad band">
      <div className="wrap">
        <div className="heading-row reveal">
          <div><Label>Games we play</Label><h2>Featured operations.</h2></div>
          <TextLink href="/operations">All operations</TextLink>
        </div>
        <div className="posters reveal">
          {operations.map(({ id, title, alt, platforms, preview }) => (
            <Link className="poster" key={id} href={`/operations#${id}`}>
              <Image src={images[id]} alt={alt} fill quality={90} sizes="(max-width: 767px) 96vw, (max-width: 1700px) 32vw, 515px" />
              <div className={`poster-code micro code-${id}`}><Crosshair aria-hidden="true" /> Operation: {id}</div>
              <div className="poster-body">
                <h3>{title} <ArrowUpRight aria-hidden="true" /></h3>
                <p>{preview}</p>
                <span><Gamepad2 aria-hidden="true" /> {platforms}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  return (
    <section className="section-pad wrap split benefits">
      <div className="reveal">
        <Label>Membership</Label>
        <h2>Why join SPZ?</h2>
        <p className="prose">We’re building our founding community. Join now and help decide what we play, what we watch, and how we spend time together.</p>
        <Checklist items={[
          "An adults-only, 21+ community across PC and console.",
          "Discord and a working microphone required for everyone.",
          "Flexible schedules, no mandatory daily attendance.",
          "Both casual and competitive gameplay.",
          "Community events, game nights, and movie nights.",
          "Opportunities to meet new people from the start.",
        ]} />
        <TextLink href="/recruitment">Membership requirements</TextLink>
      </div>
      <Photo image="player" alt="An adult gamer in a headset enjoying a session at home" caption="Real life comes first" />
    </section>
  );
}

function ActivityPreview() {
  return (
    <section className="activity-preview section-pad">
      <Image src={images.lounge} quality={90} sizes="100vw" alt="" fill />
      <div className="wrap reveal">
        <Label>Beyond the game</Label>
        <h2>Community activities.</h2>
        <nav aria-label="Community activities">
          {activities.map(({ id, Icon, title }) => (
            <Link href={`/activities#${id}`} key={id}>
              <Icon aria-hidden="true" /> {title} <ArrowUpRight aria-hidden="true" />
            </Link>
          ))}
        </nav>
        <p>Tournaments depend on interest and available participants.</p>
        <TextLink href="/activities#events">Upcoming events</TextLink>
      </div>
    </section>
  );
}

function RecruitmentPreview() {
  return (
    <section className="recruit-preview section-pad wrap">
      <div className="reveal">
        <Label>Recruitment</Label>
        <h2>How to join.</h2>
        <p className="prose">You’ll need to be 21 or older, play on PC or console, and bring a respectful, cooperative attitude. Discord membership and a working microphone are required.</p>
      </div>
      <ol className="short-process reveal">
        {["Join Discord", "Complete application", "30-day probation", "Full membership"].map((title, index) => (
          <li key={title}><Index index={index} />{title}<ChevronRight aria-hidden="true" /></li>
        ))}
      </ol>
      <PageButton href="/recruitment" primary>{recruitmentOpen ? "Begin recruitment" : "Recruitment information"}</PageButton>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <Introduction />
      <FeaturedGames />
      <Benefits />
      <ActivityPreview />
      <RecruitmentPreview />
      <Closing title="Your next squad is waiting.">
        <p>Different games. Different schedules. Different lives. One community.</p>
        <p>Join SPZ PROTOCOL and find people who make gaming worth coming back to.</p>
      </Closing>
    </>
  );
}
