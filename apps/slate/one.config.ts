import type { OneProjectOptions } from 'one';

export default {
  web: { defaultRenderMode: 'spa' },
  app: { name: 'Slate', scheme: 'slate' },
  native: {
    app: {
      imagePicker: {
        camera: 'Slate shows and records the camera you pick, your iPhone by default.',
        microphone: 'Slate records your voice with each take.',
      },
      audio: { microphone: 'Slate records your voice with each take.' },
      ios: { bundleId: 'im.cvr.slate' },
    },
  },
} satisfies OneProjectOptions;
