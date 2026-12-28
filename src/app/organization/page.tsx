import { Gamepad2, Network, ShieldCheck, UserRoundPlus } from "lucide-react";
import { pageMetadata } from "@/lib/site";
import { Closing, PageHero, Photo } from "@/components/sections";
import { Index, Label, TextLink } from "@/components/ui";
import "./organization.css";

export const metadata = pageMetadata("/organization", "The Organization", "Get to know the founding mission, people, principles, and participation expectations behind SPZ PROTOCOL, a 21+ community for PC and console gamers.", "headquarters");

const code = [
  ["Respect everyone.", "Treat people with dignity, regardless of their background, skill level, or choice of platform."],
  ["Real life comes first.", "Put work, family, and your own well-being first. Nobody owes the squad an explanation for stepping away."],
  ["No unnecessary drama.", "Talk through disagreements calmly. If you need support, bring a concern to leadership rather than starting a pile-on."],
  ["Teamwork over ego.", "Share what you know, listen to your teammates, and make a tough match easier for the next person."],
  ["Everyone deserves a place at the table.", "Make space in the conversation and welcome new players into the group."],
];

const roles = [
  { Icon: Network, title: "Founder / Commanding Officer", text: "Responsible for the overall direction, leadership, and final organizational decisions." },
  { Icon: ShieldCheck, title: "Operations Officers", text: "Assist with daily community operations, moderation, and organizational coordination." },
  { Icon: UserRoundPlus, title: "Recruitment Officers", text: "Oversee recruitment applications, probationary members, and membership reviews." },
  { Icon: Gamepad2, title: "Game Division Leaders", text: "Coordinate activities and communication around specific games." },
];

function Directive() {
  return (
    <section className="wrap section-pad directive reveal">
      <div><Label>Our mission</Label><h2>The directive.</h2></div>
      <div className="prose">
        <p>SPZ PROTOCOL exists to bring adult gamers together through shared experiences, teamwork, and genuine connections.</p>
        <p>We believe gaming should be more than an escape from everyday life. It should be an opportunity to build friendships, create memories, develop teamwork, and find a place where you belong.</p>
        <p>We welcome casual and competitive gamers, parents, working adults, PC players, and console players.</p>
        <p>Different games. Different platforms. Different lives. <strong>One community.</strong></p>
      </div>
    </section>
  );
}

function Guidelines() {
  return (
    <section id="our-code" className="band section-pad">
      <div className="wrap split org-code">
        <div className="reveal">
          <Label>Community guidelines</Label>
          <h2>Our code.</h2>
          <ol>{code.map(([title, text], index) => (
            <li key={title}>
              <Index index={index} />
              <div><h3>{title}</h3><p>{text}</p></div>
            </li>
          ))}</ol>
        </div>
        <Photo image="briefing" alt="Four teammates collaborating at a holographic map table" caption="SPZ // The founding principles" />
      </div>
    </section>
  );
}

function Leadership() {
  return (
    <section className="section-pad band leadership">
      <div className="wrap reveal">
        <Label>Responsibilities</Label>
        <h2>Leadership structure.</h2>
        <p className="prose">These are the roles that will support SPZ as our founding community grows.</p>
        <div className="org-chart">
          {roles.map(({ Icon, title, text }) => (
            <article key={title}>
              <Icon aria-hidden="true" />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function OrganizationPage() {
  return (
    <>
      <PageHero section="The organization" title="Behind" accent="the Protocol." image="headquarters">
        <p>Every organization has a purpose. Ours is bringing people together.</p>
      </PageHero>
      <Directive />
      <Guidelines />
      <section className="wrap section-pad split who-we-are">
        <Photo image="player" alt="A player relaxing at a home gaming station" caption="Different lives // One community" />
        <div className="reveal">
          <Label>Founding community</Label>
          <h2>Who we are.</h2>
          <div className="prose">
            <p>We’re bringing together adults who want to look forward to the people in their party as much as the game itself. Casual and competitive gamers, parents, and working adults are all welcome.</p>
            <p>Play on PC, PlayStation, or Xbox. Move from an RPG one week to a shooter the next. You don’t have to stick to one game, genre, or platform.</p>
            <p>The classified look is for fun. In Discord, just be yourself.</p>
          </div>
          <TextLink href="/operations">See what we play</TextLink>
        </div>
      </section>
      <Leadership />
      <section className="wrap section-pad participation reveal">
        <div>
          <Label>Membership philosophy</Label>
          <h2>Real life comes first.</h2>
          <div className="prose">
            <p>Members are expected to maintain a reasonable presence in Discord and interact when available. A quick hello or a conversation between games counts, too.</p>
            <p>Extended inactivity may prompt a friendly check-in. We value communication and connection rather than artificial activity quotas.</p>
          </div>
        </div>
        <div className="exceptions">
          <h3>You’re not required to</h3>
          <ul>
            <li>Play every day.</li>
            <li>Meet mandatory weekly gaming hours.</li>
            <li>Attend every event.</li>
            <li>Play a specific game.</li>
            <li>Prioritize gaming over family or work.</li>
          </ul>
        </div>
      </section>
      <Closing title="Find your place in the organization." />
    </>
  );
}
