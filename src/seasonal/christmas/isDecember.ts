export const isDecember = (date: Date = new Date()): boolean =>
	new Intl.DateTimeFormat("en-US", {
		month: "numeric",
		timeZone: "Europe/Oslo",
	}).format(date) === "12";
