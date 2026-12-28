import {
  Bolt, Ellipsis, Gamepad2, Hexagon, Radar, Scan, TentTree, UsersRound,
} from "lucide-react";
import { operations } from "@/lib/content";
import { pageMetadata } from "@/lib/site";
import { Closing, PageHero, Photo } from "@/components/sections";
import { JoinButton, Label, TextLink } from "@/components/ui";
import "./operations.css";

export const metadata = pageMetadata("/operations", "Operations", "Explore SPZ PROTOCOL’s gaming interests, including Call of Duty, Warframe, and Path of Exile 2. Find teammates on PC, PlayStation, and Xbox.", "skyline");

const genres = [
  { Icon: TentTree, name: "Survival" },
  { Icon: Hexagon, name: "RPG" },
  { Icon: Scan, name: "FPS" },
  { Icon: UsersRound, name: "Cooperative" },
  { Icon: Radar, name: "Strategy" },
  { Icon: Bolt, name: "Action" },
  { Icon: Ellipsis, name: "Other multiplayer" },
];

function GameBriefs() {
  return (
    <section className="wrap game-briefs" aria-label="Featured game briefings">
      {operations.map(({ id, alt, title, description, platforms, compatibility }, index) => (
        <article key={id} id={id} className="game-brief split section-pad">
          <Photo image={id} alt={alt} caption={`Operation // 0${index + 1}`} />
          <div className="brief-copy reveal">
            <Label>Operation: {id}</Label>
            <h2>{title}</h2>
            <p className="prose">{description}</p>
            <div className="compatibility">
              <h3><Gamepad2 aria-hidden="true" /><span className="sr-only">Platforms: </span>{platforms}</h3>
              <p>{compatibility}</p>
            </div>
            <JoinButton source="operation">Join on Discord</JoinButton>
          </div>
        </article>
      ))}
    </section>
  );
}

export default function OperationsPage() {
  return (
    <>
      <PageHero section="Game directory" title="Active" accent="operations." image="skyline">
        <p>Different missions. Different worlds. One organization.</p>
      </PageHero>
      <GameBriefs />
      <section className="band section-pad genres">
        <div className="wrap reveal">
          <Label>Unlisted operations</Label>
          <div className="heading-row">
            <h2>Nothing else is off limits.</h2>
            <p className="prose">SPZ PROTOCOL is not restricted to a fixed list of games. If members want to explore something new, we’re open to it.</p>
          </div>
          <ul>
            {genres.map(({ Icon, name }) => <li key={name}><Icon aria-hidden="true" />{name}</li>)}
          </ul>
        </div>
      </section>
      <section className="wrap section-pad split platforms">
        <div className="reveal">
          <Label>Cross-platform community</Label>
          <h2>PC and console.</h2>
          <div className="prose">
            <p>Play where you’re comfortable. SPZ welcomes PC and console gamers, and crossplay lets more of us share the same session.</p>
            <p>Compatibility depends on the individual game, version, and settings. Share your platform in Discord so others know how to join you.</p>
          </div>
          <TextLink href="/activities">Community activities</TextLink>
        </div>
        <Photo image="lounge" alt="A game controller and headset in front of a PC setup" />
      </section>
      <Closing title="Ready to join the next operation?" />
    </>
  );
}
