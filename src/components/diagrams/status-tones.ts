/** The dot beside a status: how the object is doing. */
export const STATUS_TONES = {
	neutral: "bg-foreground/40",
	active: "bg-docs-info",
	success: "bg-docs-success",
	danger: "bg-destructive",
} as const;

export type StatusTone = keyof typeof STATUS_TONES;
