# Strategy — A Poem for the Last Message You Never Sent

One original poem about the last message never sent, written with AI.

## Approach

The judge weighs, in order: (1) how strongly the poem captures the feeling
of the unsent message, (2) craft — imagery, rhythm, language, (3) originality,
(4) fit to theme. So the poem was built feeling-first, not explanation-first.

## Pattern followed

The proven winning family from the short-text competitions (feel-held):
a quiet concrete scene with specific sensory detail, no direct address to
the judge, no big dramatic words — the feeling carried by small concrete
gestures and objects, not explained. Applied here to poem form: the unsent
message is never stated outright as an emotion; it lives in objects — a
voicemail, sawdust in a workbench, tomatoes that came up against expectation,
a porch light, a cursor blinking.

Ten variants were built across ten different unsent-message scenarios
(apology, I-miss-you, congratulations withheld, goodbye, confession,
thank-you, warning, invitation, forgiveness asked, last words to someone
gone) and four forms (free verse, sonnet, haiku sequence, found poem),
then compared in COMPARISON.md. The best was chosen, not the first finished.

## The chosen poem

"Last words to someone gone": the writer keeps calling a dead father's
number to hear his voicemail, types a message about the tomatoes and the
mended fence, and stops. The single most specific sensory memory — the
father's hand over the writer's, guiding a plane along a board — carries
the whole unsent message, following the "unsent" winning mechanism (one
specific sensory memory, sincerity over punchline). The closing turn —
"Some messages aren't for sending. They're for keeping" — reframes the
unsent message as an act of keeping, not a failure.

## Program

`main.ts` deterministically writes the poem to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (758 characters — inside the gate's
1–1000 character limit). No network, no extra files, no input read.
