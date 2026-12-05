import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createSession } from '../scripts/play-text.js';
import { ENDING_SCENES } from '../src/dialogue.js';

// 8.1.2: fixes from the 8.1 playtests.

test('8.1.2: the text client plays the ending scene once, and stops promising tournaments after the career ends', () => {
  const s = createSession(4242);
  s.run.favor = 0;
  s.run.status = 'lost';
  s.run.endReason = 'The Emperor\'s Favour is gone.';
  const out = s.exec('look');
  const firstLine = ENDING_SCENES.favour.find((b) => b.text)?.text.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim().slice(0, 40);
  assert.ok(firstLine && out.includes(firstLine), 'the ending scene is shown');
  assert.match(out, /They come for you at dawn/);
  assert.doesNotMatch(out, /Coming up in/);
  assert.doesNotMatch(out, /Next tournament in/);
  const again = s.exec('look');
  assert.ok(!again.includes(firstLine), 'the ending plays once');
});
