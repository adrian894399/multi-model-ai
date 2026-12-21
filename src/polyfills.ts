import 'web-streams-polyfill/polyfill';
import structuredClonePolyfill from '@ungap/structured-clone';

const g = globalThis as Record<string, any>;

if (typeof g.structuredClone !== 'function') {
  g.structuredClone = structuredClonePolyfill;
}

if (typeof g.TextDecoderStream === 'undefined' && typeof g.TransformStream !== 'undefined') {
  g.TextDecoderStream = class TextDecoderStream extends g.TransformStream {
    constructor(label = 'utf-8', options?: { fatal?: boolean; ignoreBOM?: boolean }) {
      const decoder = new TextDecoder(label, options);
      super({
        transform(chunk: BufferSource, controller: any) {
          const text = decoder.decode(chunk, { stream: true });
          if (text) controller.enqueue(text);
        },
        flush(controller: any) {
          const text = decoder.decode();
          if (text) controller.enqueue(text);
        },
      });
    }
  };
}

if (typeof g.TextEncoderStream === 'undefined' && typeof g.TransformStream !== 'undefined') {
  g.TextEncoderStream = class TextEncoderStream extends g.TransformStream {
    constructor() {
      const encoder = new TextEncoder();
      super({
        transform(chunk: string, controller: any) {
          const bytes = encoder.encode(String(chunk));
          if (bytes.length > 0) controller.enqueue(bytes);
        },
      });
    }
  };
}
