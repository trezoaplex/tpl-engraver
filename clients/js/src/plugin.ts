import { UmiPlugin } from '@trezoaplex-foundation/umi';
import { createMplEngraverProgram } from './generated';

export const tplEngraver = (): UmiPlugin => ({
  install(umi) {
    umi.programs.add(createMplEngraverProgram(), false);
  },
});
