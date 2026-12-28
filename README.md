# SPZ PROTOCOL

Five public Next.js App Router pages, with locally hosted images (in `src/assets/images`) and typefaces. Applications, onboarding, and event responses stay on Discord. The website never asks visitors to sign in or grant microphone access.

## Launch and updates

Install with `npm ci`. Use the configured PostgreSQL connection (`DATABASE_URL`) for the existing health check and daily totals. On a new instance, apply `src/db/schema.ts` with Drizzle before serving traffic. The supplied `drizzle.config.json` targets the local development database; configure the correct database target separately before applying schema changes in another environment. Run locally with `npm run dev`, or build with `npm run build` and deploy the Node application behind HTTPS.

Page content and settings are server rendered at build time; rebuild after editing. These optional values are read in `src/lib/site.ts`:

| Setting | Behavior |
| --- | --- |
| `SITE_URL` | The final public HTTPS origin. Enables absolute canonical links, social preview images and the five-page sitemap. No placeholder domain is published. |
| `RECRUITMENT_OPEN` | Set to `true` while accepting founding applications (launch setting), `false` to mark recruitment paused. This is an organizational setting, not a Discord online indicator. Check it and the invitation before publishing. |
| `MEMBERSHIP_FEE_POLICY` | Confirmed policy in plain text. If absent, the FAQ identifies it as unconfirmed and directs readers to Discord. |
| `TIKTOK_URL`, `YOUTUBE_URL` | Official HTTPS profile URLs. Unconfigured links are omitted. |

- The invite and navigation are in `src/lib/protocol.ts`. Update the single invitation if Discord rotates it.
- Shared game descriptions, platform details, activities, eligibility, stages and values are in `src/lib/content.ts`.
- Publish confirmed activities in `src/lib/events.ts` using the `CommunityEvent` type. Provide unique IDs, ISO 8601 times with a UTC offset, confirmed category, optional featured game, status, copy and a Discord announcement or RSVP URL. Times are labeled in UTC. Ended entries expire at `endsAt` (or `startsAt` if omitted); the activities page revalidates every five minutes. With no entries, the official Discord invitation remains available.
- Community guidelines, leadership roles and participation expectations live in `src/app/organization/page.tsx`; the recruitment FAQ is in `src/app/recruitment/page.tsx`.

## Conversion measurement

The `spz_daily_totals` table stores a day, a page from the known navigation, a metric from a fixed list and a total. The table is available through Drizzle; there is no public reporting endpoint. Compare the sum of invitation-click metrics with `view` totals over the same period to estimate clicks per page view. These are **not** unique people, accepted invitations, completed applications or members. Test clicks, repeated visits, and blocking of measurement can affect the totals. No IP, query string, identifier, account, referrer, or browser profile is stored by the counter. Do Not Track and Global Privacy Control opt out.

## Artwork

The full SPZ insignia matches the brief and was sourced from the SPZ Protocol Discord server linked in the invitation. Only the surrounding square backdrop was removed. The navigation, favicon and scene patches use this same mark. The transparent master is in `src/assets/images/spz-protocol-master.webp`. All site images are WebP files in `src/assets/images`.

The three game images are publisher promotional artwork from [Call of Duty: Modern Warfare II on PlayStation](https://www.playstation.com/en-us/games/call-of-duty-modern-warfare-ii/), [Warframe on Steam](https://store.steampowered.com/app/230410/Warframe/) and [Path of Exile 2 on PlayStation](https://www.playstation.com/en-us/games/path-of-exile-2/). Their respective owners retain rights; no affiliation or partnership is implied. Review publisher usage terms before public launch. The remaining scenes are original illustrative campaign images, not member portraits or records of real events.
# spz-protocol
