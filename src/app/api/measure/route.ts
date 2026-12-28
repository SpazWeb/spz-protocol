import { sql } from "drizzle-orm";
import { getDb } from "@/db";
import { traffic } from "@/db/schema";
import { inviteLocations, navigation } from "@/lib/protocol";

const metrics = new Set<string>(["view", ...inviteLocations]);

export async function POST(request: Request) {
  const headers = request.headers;
  if (headers.get("dnt") === "1" || headers.get("sec-gpc") === "1") return new Response(null, { status: 204 });
  const origin = headers.get("sec-fetch-site");
  if (origin && origin !== "same-origin") return new Response(null, { status: 403 });
  if (Number(headers.get("content-length") ?? Infinity) > 64) return new Response(null, { status: 413 });
  const [page, metric, extra] = (await request.text()).split("|");
  if (extra !== undefined || !navigation.some(({ href }) => href === page) || !metrics.has(metric)) {
    return new Response(null, { status: 400 });
  }
  await getDb().insert(traffic).values({ page, metric }).onConflictDoUpdate({
    target: [traffic.day, traffic.page, traffic.metric],
    set: { total: sql`${traffic.total} + 1` },
  });
  return new Response(null, { status: 204 });
}
