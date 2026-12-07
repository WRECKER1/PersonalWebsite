/** Visitor count storage ("Readers to date"). See lib/counter.ts for where it is kept. */
import { makeCounter } from "@/lib/counter";

const visits = makeCounter("visitors", "visits.json");

export const getVisits = visits.get;
export const addVisit = visits.increment;
