// Example belt ladders and ready-to-test rows for the style pages' illustrative cards.
// Names are invented. Every school sets its own belts in BeltManager; these are common examples.
import type { Belt } from './belts';

export interface Rung {
  belt: Belt;
  rank: string;
  label?: string;
  stripes?: number;
}

export interface ReadyRow {
  name: string;
  from: Belt;
  to: Belt;
  meta?: string;
  status?: 'ready' | 'close';
}

export const KARATE_LADDER: Rung[] = [
  { belt: 'white', rank: '10th kyu' },
  { belt: 'yellow', rank: '9th kyu' },
  { belt: 'orange', rank: '8th kyu' },
  { belt: 'green', rank: '6th kyu' },
  { belt: 'purple', rank: '4th kyu' },
  { belt: 'brown', rank: '2nd kyu' },
  { belt: 'black', rank: '1st dan' },
];

export const TAEKWONDO_LADDER: Rung[] = [
  { belt: 'white', rank: '10th geup' },
  { belt: 'yellow', rank: '8th geup' },
  { belt: 'green', rank: '6th geup' },
  { belt: 'blue', rank: '4th geup' },
  { belt: 'red', rank: '2nd geup' },
  { belt: 'black', rank: '1st dan / poom' },
];

export const BJJ_LADDER: Rung[] = [
  { belt: 'white', rank: '0–4 stripes', stripes: 4 },
  { belt: 'blue', rank: '0–4 stripes', stripes: 2 },
  { belt: 'purple', rank: '0–4 stripes' },
  { belt: 'brown', rank: '0–4 stripes' },
  { belt: 'black', rank: 'Degrees' },
];

export const JUDO_LADDER: Rung[] = [
  { belt: 'white', rank: '6th kyu' },
  { belt: 'yellow', rank: '5th kyu' },
  { belt: 'orange', rank: '4th kyu' },
  { belt: 'green', rank: '3rd kyu' },
  { belt: 'blue', rank: '2nd kyu' },
  { belt: 'brown', rank: '1st kyu' },
  { belt: 'black', rank: '1st dan' },
];

export const READY_KYU: ReadyRow[] = [
  { name: 'Ava Thompson', from: 'white', to: 'yellow', meta: '10th kyu → 9th kyu' },
  { name: 'Noah Patel', from: 'orange', to: 'green', meta: '8th kyu → 6th kyu' },
  { name: 'Grace Kim', from: 'purple', to: 'brown', meta: '4th kyu → 2nd kyu', status: 'close' },
];

export const READY_GEUP: ReadyRow[] = [
  { name: 'Liam Carter', from: 'white', to: 'yellow', meta: '10th geup → 8th geup' },
  { name: 'Isabella Nguyen', from: 'green', to: 'blue', meta: '6th geup → 4th geup' },
  { name: 'Mason Rivera', from: 'blue', to: 'red', meta: '4th geup → 2nd geup', status: 'close' },
];

export const READY_BJJ: ReadyRow[] = [
  { name: 'Daniel Ortiz', from: 'white', to: 'blue', meta: '4 stripes · 18 months at belt' },
  { name: 'Chloe Bennett', from: 'blue', to: 'purple', meta: '4 stripes · 2 years at belt' },
  { name: 'Marcus Hill', from: 'purple', to: 'brown', meta: '3 stripes · 18 months at belt', status: 'close' },
];

export const READY_JUDO: ReadyRow[] = [
  { name: 'Emma Walsh', from: 'white', to: 'yellow', meta: '6th kyu → 5th kyu' },
  { name: 'Lucas Romero', from: 'orange', to: 'green', meta: '4th kyu → 3rd kyu' },
  { name: 'Zoe Jackson', from: 'blue', to: 'brown', meta: '2nd kyu → 1st kyu', status: 'close' },
];
