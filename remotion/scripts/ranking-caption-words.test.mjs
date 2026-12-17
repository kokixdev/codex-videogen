import assert from 'node:assert/strict';
import {test} from 'node:test';
import {rankingCaptionWords} from '../src/ranking-caption-words.ts';

test('normalizes legacy timing in seconds using the real fps', () => {
  const [word] = rankingCaptionWords({
    startFrame: 0, endFrame: 45, words: [{word: 'first', start: .2, end: .4}],
  }, 25);
  assert.deepEqual(word, {word: 'first', startFrame: 5, endFrame: 10});
});

test('retains precise frame-based timings when both formats exist', () => {
  const [word] = rankingCaptionWords({
    startFrame: 0, endFrame: 90, words: [{word: 'first', start: .2, end: .4, startFrame: 7, endFrame: 11}],
  }, 30);
  assert.deepEqual(word, {word: 'first', startFrame: 7, endFrame: 11});
});

test('handles text-only and blank captions without throwing', () => {
  assert.deepEqual(rankingCaptionWords({startFrame: 12, endFrame: 24, text: 'hello  studio'}, 30), [
    {word: 'hello', startFrame: 12, endFrame: 24},
    {word: 'studio', startFrame: 12, endFrame: 24},
  ]);
  assert.deepEqual(rankingCaptionWords({startFrame: 12, endFrame: 24}, 30), []);
});
