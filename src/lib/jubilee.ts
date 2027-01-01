/** @format */

const DAY_MS = 24 * 60 * 60 * 1000;
const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;

// School was established on 10 June 2002. Dates are midnight in India (IST).
const JUBILEE_START = Date.parse("2026-06-10T00:00:00+05:30");
const JUBILEE_DAY = Date.parse("2027-06-10T00:00:00+05:30");
const JUBILEE_END = Date.parse("2028-06-10T00:00:00+05:30");

/**
 * Days left until the silver jubilee: positive during the jubilee year,
 * 0 for the year after the anniversary, null outside the jubilee period.
 */
export function getJubileeDaysLeft(now: number = Date.now()): number | null {
	if (now < JUBILEE_START || now >= JUBILEE_END) return null;
	return now >= JUBILEE_DAY ? 0 : Math.ceil((JUBILEE_DAY - now) / DAY_MS);
}

/** Completed years since 10 June 2002; goes up every 10 June (IST). */
export function getCompletedYears(now: number = Date.now()): number {
	const ist = new Date(now + IST_OFFSET_MS);
	const month = ist.getUTCMonth(); // 5 = June
	const reachedAnniversary =
		month > 5 || (month === 5 && ist.getUTCDate() >= 10);
	return ist.getUTCFullYear() - 2002 - (reachedAnniversary ? 0 : 1);
}
