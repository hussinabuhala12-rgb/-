import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isSurahAvailableForReciter,
  RECITERS,
  resolveAudioPlaybackTarget,
} from './audioService';

test('RECITERS includes requested reciters with valid playback targets', () => {
  const ajamy = RECITERS.find((r) => r.id === 'ajamy');
  const idrees = RECITERS.find((r) => r.id === 'idrees_abkar');
  const mousa = RECITERS.find((r) => r.id === 'abdullah_mousa');
  const fayez = RECITERS.find((r) => r.id === 'saud_fayez');

  assert.ok(ajamy);
  assert.ok(idrees);
  assert.ok(mousa);
  assert.ok(fayez);

  const ajamyTarget = resolveAudioPlaybackTarget(ajamy, 93, 1);
  assert.deepEqual(ajamyTarget, {
    url: 'https://everyayah.com/data/Ahmed_ibn_Ali_al-Ajamy_128kbps_ketaballah.net/093001.mp3',
    mode: 'ayah',
  });

  const idreesTarget = resolveAudioPlaybackTarget(idrees, 93, 1);
  assert.deepEqual(idreesTarget, {
    url: 'https://cdn.mp3quran.net/audio/idrees-abkar/r1/093.mp3',
    mode: 'surah',
  });

  const mousaTarget = resolveAudioPlaybackTarget(mousa, 112, 1);
  assert.deepEqual(mousaTarget, {
    url: 'https://cdn.mp3quran.net/audio/abdullah-mousa/r1/112.mp3',
    mode: 'surah',
  });

  assert.equal(isSurahAvailableForReciter(fayez, 112), true);
  assert.equal(isSurahAvailableForReciter(fayez, 93), false);
  const fayezTarget = resolveAudioPlaybackTarget(fayez, 1, 1);
  assert.ok(fayezTarget?.url.startsWith('https://archive.org/download/'));
  assert.equal(fayezTarget?.mode, 'surah');
  assert.equal(resolveAudioPlaybackTarget(fayez, 93, 1), null);
});
