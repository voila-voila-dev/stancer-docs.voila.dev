import { expect, test } from "bun:test";

import { elapsedAtEachAttempt } from "#/docs/webhook-retries";

test("the 15 delivery attempts end 1 day 11:31:52 after the first failure, as Stancer documents", () => {
	const elapsed = elapsedAtEachAttempt();
	expect(elapsed).toHaveLength(15);
	expect(elapsed.at(-1)).toBe(((24 + 11) * 60 + 31) * 60 + 52);
});
