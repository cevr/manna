import { stagingVoice } from '@manna/film/core';

/**
 * The film's two voices in conversation, read through text-to-dialogue on the
 * staging voice's model and settings. The steward is the house staging voice,
 * which the owner's own recording replaces (owner, 2026-11-19, q156: "You as
 * the steward, an AI voice as the guest"); the guest is ElevenLabs' premade
 * "Liam", a young man's voice, distinct from the steward's.
 */
export const voice = {
  model: stagingVoice.model,
  settings: stagingVoice.settings,
  voices: [
    { name: 'steward', voiceId: stagingVoice.voices[0].voiceId },
    { name: 'guest', voiceId: 'TX3LPaxmHKxFdv7VOQHJ' },
  ],
} as const;
