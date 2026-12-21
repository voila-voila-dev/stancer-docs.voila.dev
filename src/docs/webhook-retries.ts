/** The wait before each delivery attempt of a webhook, in seconds, as Stancer's API page lists them. */
export const webhookRetryDelays: ReadonlyArray<number> = [
	15, 16, 31, 96, 271, 640, 1311, 2416, 4111, 6576, 10_015, 14_656, 20_751, 28_576, 38_431,
];

/** The time elapsed at each attempt, in seconds. */
export function elapsedAtEachAttempt(
	delays: ReadonlyArray<number> = webhookRetryDelays,
): ReadonlyArray<number> {
	let total = 0;
	return delays.map((delay) => {
		total += delay;
		return total;
	});
}
