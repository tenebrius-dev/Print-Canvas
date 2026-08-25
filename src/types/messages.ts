import type { CreateFramePayload } from './index';

export type UIMessage =
  | { type: 'create-frame'; payload: CreateFramePayload }
  | { type: 'resize'; payload: { height: number } };

export type PluginMessage =
  | { type: 'frame-created' };
