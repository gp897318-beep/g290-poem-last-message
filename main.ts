// A Poem for the Last Message You Never Sent
// Entry program: deterministically writes one original poem to entry.txt.
// No network, no extra files, no input read.
// Poem: "last words to someone gone" — voicemail, sawdust, tomatoes.
// Chosen as best of 10 variants (see COMPARISON.md): quiet concrete scene,
// feeling carried by small objects, nothing explained, no address to the judge.
// Final-round submit: entry-10, 758 chars, re-typed in the submit session.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const POEM = `Your number is still in my phone.
I call it sometimes, just to hear
the voicemail, your voice saying
leave a message, like you're out back
in the workshop, sawdust on your sleeves,
and you'll get to it when the glue dries.
I typed Dad, the tomatoes came up
this year, the ones you said wouldn't,
and the fence you mended in April
is holding. I miss you. Then I stopped.
The cursor blinked, patient as a porch light.
Outside, the rain came down in sheets
on the shed roof, the way it did
the summer you taught me to plane a board
straight, your hand over mine, guiding.
I didn't send it. Some messages
aren't for sending. They're for keeping,
like the voicemail, like the sawdust
still in the cracks of the workbench,
like your voice, saying leave a message.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), POEM, "utf8");
