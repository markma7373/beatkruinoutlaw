# Beat Kruin Outlaw

Beat Kruin Outlaw is a Magic: The Gathering Three Card Blind (3CB) puzzle.
Your opponent plays Black Lotus, Kruin Outlaw, and Fury.
You have Black Lotus and Lotus Petal. Choose a third card that wins both
on the play and on the draw for a 6–0 (WW) result.

[Play Beat Kruin Outlaw](https://markma7373.github.io/beatkruinoutlaw/)

## How to play

Enter a card name and press **Check**, or select a Scryfall suggestion to check
it immediately. For double-faced cards, you can enter the front name or the
full name shown in the suggestions. Only the front name appears in the table.

Your browser saves solved answers in local storage under `beatkruinoutlaw:solved`.
On first use, the game imports matching answers from its previous storage key.
Use **Reset progress** to clear this puzzle’s progress.

The [Rules](rule.html) show the two decks. The [Notes](note.html) explain the
answer hints and how progress is saved.

## Maintain the answer list

Each entry in [answers.js](answers.js) contains a `code` and a `hashes` array.

- Start the code with `C` (colorless), `W` (white), `U` (blue), `B` (black),
  `R` (red), `G` (green), `Z` (multicolor), `A` (artifact), or `L` (land).
- Append the word lengths from the English name, separated by underscores.
  Count punctuation as part of the word. Use a suffix such as `b` to distinguish
  entries with the same code.
- For each accepted name, apply Unicode NFKC normalization, trim leading and
  trailing whitespace, and convert to lowercase. Encode the result as UTF-8 and
  store its SHA-256 digest as lowercase hexadecimal. Keep the English name’s
  hash first because saved progress uses it as the answer’s identifier.

Keep plaintext names out of [answers.js](answers.js). The answer table and
shared progress use the same automatic ordering. Categories follow `CWUBRGZAL`.
Within each category, compare word lengths numerically from left to right.
If one sequence is a prefix of another, the shorter sequence comes first.
Identical length sequences keep their source order, ignoring suffixes such as
`b`. Answer checking runs
in the browser against the public hashes.
