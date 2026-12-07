import { addBallPlayed, getBallsPlayed } from "@/lib/snooker";

export const dynamic = "force-dynamic";

const reply = (count: number | null) =>
  Response.json({ count }, { headers: { "Cache-Control": "no-store" } });

/** Balls played to date, across all players. */
export async function GET() {
  try {
    return reply(await getBallsPlayed());
  } catch {
    return reply(null);
  }
}

/** Records one ball played and returns the new total. */
export async function POST() {
  try {
    return reply(await addBallPlayed());
  } catch (error) {
    // Usually a serverless host with no Redis store connected; the page then shows the player's own count only.
    console.warn("[snooker counter] could not save the count:", error instanceof Error ? error.message : error);
    return reply(null);
  }
}
