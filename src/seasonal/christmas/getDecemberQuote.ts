import { isDecember } from "./isDecember";

const DECEMBER_QUOTES = [
	"Velkommen, desember. Nå teller vi ned til jul.",
	"En kopp kakao og en liten pause hører desember til.",
	"Julelys gjør de mørke morgenene litt lunere.",
	"Det er lov å glede seg til pepperkakene.",
	"Del litt julestemning med en kollega i dag.",
	"En klementinpause passer fint i desember.",
	"Det trenger ikke være snø for å få julestemning.",
	"Ta deg tid til en juleprat mellom oppgavene.",
	"Noen pepperkaker er til pynt. Resten kan spises.",
	"Julemusikk på øret og én oppgave om gangen.",
	"Hvilken julesang har du fått på hjernen i dag?",
	"Et lite julelys kan lyse opp en mørk morgen.",
	"Lussekatter og lyse øyeblikk hører dagen til.",
	"Det er ti dager igjen. Pepperkakene er i rute.",
	"Julestemning kan begynne med lukten av gran.",
	"Den beste julepraten trenger ingen møteinnkalling.",
	"Gi et smil i førjulsgave til noen i dag.",
	"En ekstra pepperkake gjør seg til ettermiddagskaffen.",
	"Det er plass til litt juleglede mellom oppgavene.",
	"Fire dager igjen. Husk å smake på julebaksten.",
	"La julefreden få en liten tjuvstart i dag.",
	"Nå er det lov å nynne på den samme julesangen igjen.",
	"Lille julaften. Vi håper julefreden er på vei.",
	"God jul til alle sammen, og takk for innsatsen!",
	"Første juledag. Vi ønsker deg en rolig og fin dag.",
	"Andre juledag. Fortsatt god jul til alle sammen.",
	"Romjul er en fin tid for kaffe og julekaker.",
	"Det er fortsatt jul, og lov å ta en pepperkake til.",
	"La julelysene lyse noen dager til.",
	"Snart nytt år, men først litt mer romjul.",
	"Godt nytt år, og takk for året vi har delt.",
];

export const getDecemberQuote = (
	date: Date = new Date(),
): string | undefined => {
	if (!isDecember(date)) {
		return undefined;
	}

	const day = Number(
		new Intl.DateTimeFormat("en-US", {
			day: "numeric",
			timeZone: "Europe/Oslo",
		}).format(date),
	);

	return DECEMBER_QUOTES[day - 1];
};
