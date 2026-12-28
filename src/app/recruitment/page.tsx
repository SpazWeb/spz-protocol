import { Plus } from "lucide-react";
import { eligibility, stages } from "@/lib/content";
import { discordInvite } from "@/lib/protocol";
import { feePolicy, pageMetadata, recruitmentOpen } from "@/lib/site";
import { Checklist, Closing, PageHero } from "@/components/sections";
import { Index, JoinButton, Label } from "@/components/ui";
import "./recruitment.css";

export const metadata = pageMetadata(
  "/recruitment",
  "Recruitment",
  "Learn how to join SPZ PROTOCOL on Discord. Read the 21+ eligibility requirements, application steps, 30-day probation, and answers to common questions.",
  "access",
);

const questions = [
  [
    "Do I have to play every day?",
    "No. SPZ understands that real life comes first. Members participate when their schedules allow.",
  ],
  [
    "Is SPZ competitive?",
    "SPZ welcomes competitive players, but the organization is not an esports team. Teamwork, friendship, and enjoyment come first.",
  ],
  [
    "Do I need a microphone?",
    "Yes. A working microphone and Discord access are mandatory because communication is central to the community.",
  ],
  [
    "Can I join if I play on console?",
    "Absolutely. SPZ welcomes PC and console gamers.",
  ],
  [
    "Do I have to play Call of Duty?",
    "No. Call of Duty, Warframe, and Path of Exile 2 are primary games, but other games are welcome.",
  ],
  [
    "What happens if I become busy with work or family?",
    "That’s completely understandable. SPZ does not expect members to sacrifice personal responsibilities for gaming.",
  ],
  [
    "Am I guaranteed full membership after 30 days?",
    "No. The probationary period is an opportunity for both the recruit and the organization to determine whether the community is a good fit.",
  ],
];

function Eligibility() {
  return (
    <section className="wrap section-pad requirements reveal" id="requirements">
      <div className="heading-row">
        <div>
          <Label>Before you apply</Label>
          <h2>Eligibility requirements.</h2>
        </div>
        <p className="prose">
          Unpredictable schedule? You’re welcome here. Work, family, and
          responsibilities come first.
        </p>
      </div>
      <dl className="eligibility">
        {eligibility.map(({ Icon, label, value }) => (
          <div key={label}>
            <dt className="micro">
              <Icon aria-hidden="true" />
              {label}
            </dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Process() {
  return (
    <section className="band section-pad" id="process">
      <div className="wrap recruitment-split">
        <div className="process-intro">
          <Label>Step by step</Label>
          <h2>Recruitment process.</h2>
          <p className="prose">
            Applications start in Discord. Joining the server alone does not
            start probation.
          </p>
          <JoinButton source="process" />
        </div>
        <ol className="stage-list">
          {stages.map(({ title, text }, index) => (
            <li key={title} className="reveal">
              <div className="micro">
                Stage <Index index={index} />
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Trial() {
  return (
    <section className="wrap section-pad trial split" id="trial">
      <div className="dial-mount" aria-hidden="true">
        <div className="trial-dial">
          <div>
            <span>30</span>Days
          </div>
        </div>
      </div>
      <div className="reveal">
        <Label>Probationary membership</Label>
        <h2>The 30-day trial.</h2>
        <p className="prose">
          The first month is about getting to know each other. Here’s what we
          ask of you during probation:
        </p>
        <Checklist
          items={[
            "Introduce yourself.",
            "Participate in community discussions.",
            "Join gaming sessions when available.",
            "Demonstrate respectful communication.",
            "Become familiar with SPZ culture.",
          ]}
        />
        <p className="prose">
          There are no mandatory daily logins or weekly gaming quotas.
          Leadership may extend the probationary period when appropriate.
        </p>
      </div>
    </section>
  );
}

function Questions() {
  return (
    <section className="wrap section-pad recruitment-split questions" id="faq">
      <div className="process-intro">
        <Label>Recruitment FAQ</Label>
        <h2>Frequently asked questions.</h2>
      </div>
      <div className="faq-list">
        {questions.map(([question, answer]) => (
          <details name="recruitment-faq" key={question}>
            <summary>
              {question}
              <Plus aria-hidden="true" />
            </summary>
            <p>
              {answer}
              {question === "Are there membership fees?" && !feePolicy && (
                <>
                  {" "}
                  <a
                    href={discordInvite}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-invite="faq"
                  >
                    Check with SPZ on Discord
                  </a>{" "}
                  before applying.
                </>
              )}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

export default function RecruitmentPage() {
  return (
    <>
      <PageHero
        section="Recruitment"
        title="Access is"
        accent="not automatic."
        image="access"
        recruitment={recruitmentOpen}
      >
        <p>Every great organization begins with the right people.</p>
        <p>
          If you’re 21 or older, enjoy gaming, and value teamwork and genuine
          connections, we want to hear from you.
        </p>
        {!recruitmentOpen && (
          <p>Applications are currently paused. Check Discord for updates.</p>
        )}
      </PageHero>
      <Eligibility />
      <Process />
      <Trial />
      <Questions />
      <Closing title="The next chapter starts here.">
        <p>You bring the personality. We’ll bring the squad.</p>
      </Closing>
    </>
  );
}
