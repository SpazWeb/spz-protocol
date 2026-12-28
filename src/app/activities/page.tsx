import { ArrowUpRight, CalendarClock } from "lucide-react";
import { activities } from "@/lib/content";
import { upcomingEvents } from "@/lib/events";
import { pageMetadata } from "@/lib/site";
import { Closing, PageHero } from "@/components/sections";
import { Index, JoinButton, Label, TextLink } from "@/components/ui";
import "./activities.css";

export const metadata = pageMetadata("/activities", "Community Activities", "Explore game nights, movie nights, open sessions, and community events with SPZ PROTOCOL. Check upcoming activities and join us on Discord.", "lounge");
export const revalidate = 300;

const timeFormat = new Intl.DateTimeFormat("en-US", {
  year: "numeric", month: "short", day: "numeric", hour: "numeric", minute: "2-digit", timeZone: "UTC", timeZoneName: "short",
});

function Events() {
  const events = upcomingEvents();
  return (
    <section className="events band section-pad" id="events">
      <div className="wrap reveal">
        <Label>Upcoming events</Label>
        {events.length === 0 ? (
          <div className="empty-schedule">
            <div className="schedule-icon"><CalendarClock aria-hidden="true" /></div>
            <div>
              <h2>No active events.</h2>
              <p>New operations and community activities will be announced through the SPZ PROTOCOL Discord server.</p>
            </div>
            <JoinButton source="events">Open Discord</JoinButton>
          </div>
        ) : (
          <div className="event-board">
            <h2>Event schedule.</h2>
            {events.map(event => (
              <article key={event.id}>
                <div>
                  <time dateTime={event.startsAt}>{timeFormat.format(new Date(event.startsAt))}</time>
                  <span className="micro">{event.status}</span>
                </div>
                <div>
                  <span className="micro">{event.category}{event.game && ` // ${event.game}`}</span>
                  <h3>{event.title}</h3>
                  <p>{event.description}</p>
                </div>
                <a className="text-link" href={event.discordUrl} rel="noopener noreferrer" target="_blank">
                  {event.status === "RSVP open" ? "RSVP on Discord" : "Announcement"} <ArrowUpRight aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default function ActivitiesPage() {
  return (
    <>
      <PageHero section="Community activities" title="Beyond" accent="the game." image="lounge">
        <p>The best memories aren’t always made during the match.</p>
      </PageHero>
      <section className="section-pad wrap activities">
        <div className="heading-row reveal">
          <div><Label>How we connect</Label><h2>Time together.</h2></div>
          <TextLink href="#events">Upcoming events</TextLink>
        </div>
        <p className="prose">These are the activities we’re building toward. As a founding member, you’ll help decide what we do first.</p>
        <ol className="activities-list">
          {activities.map(({ id, Icon, title, text }, index) => (
            <li key={id} id={id} className="reveal">
              <Index index={index} />
              <Icon aria-hidden="true" />
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>
      <Events />
      <Closing title="Your next squad is waiting.">
        <p>Bring a game, a movie suggestion, or just yourself.</p>
      </Closing>
    </>
  );
}
