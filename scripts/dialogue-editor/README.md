# Dialogue tree editor

The designer reads and edits the game's conversations on a private Claude artifact page ("Dialogue tree editor"). These scripts feed it and bring the edits back. Nothing here runs in the game.

1. `npm install --no-save acorn`
2. `node scripts/dialogue-editor/extract.mjs . <dir>` reads `src/dialogueTrees.js` and `src/dialogue.js` and writes `scenes.json`, `lines.json` and `faces.json`. The page (`page.html`, served as `index.html`) loads those three. For the page, `lines.json` only needs `id`, `v`, `num` and the placeholder names as `tk` (the keys of `tok`).
3. The page saves to its own database: `edits/<line id>` (`v`, `base`), `replies/<id>` (proposed new replies) and `notes/<scene id>`.
4. `node scripts/dialogue-editor/apply.mjs . <dir> edits.json` writes edits (`[{ id, v, base }]`) into the source. It skips any line whose text has changed since the edit was made. New replies and notes are applied by hand.
5. After applying: tests, the changelog, `scripts/text-index.js`, and `npm run check` if a number changed. Then refresh the page's data and clear the applied edits.

Line ids come from the place in the code (function and property path), so they survive rewording but not moving a line to another branch.
