/** Balls played on the snooker practice page (/snooker_practice), across all players. */
import { makeCounter } from "@/lib/counter";

const balls = makeCounter("snooker:balls", "snooker-balls.json");

export const getBallsPlayed = balls.get;
export const addBallPlayed = balls.increment;
