// Belt colours for the site's illustrative belt chips. The same hexes as the belt band
// (tailwind.config.mjs `bg-belt`) plus red. Decoration and examples only: these chips sit in
// marketing visuals, never claims about a real student.
export const BELT_COLORS = {
  white: '#F4F1E8',
  yellow: '#F5C518',
  orange: '#F0790E',
  green: '#2E9E4F',
  blue: '#2563EB',
  purple: '#7C3AED',
  brown: '#8B5A2B',
  red: '#C62828',
  black: '#14161F',
} as const;

export type Belt = keyof typeof BELT_COLORS;

const DARK: Belt[] = ['blue', 'purple', 'brown', 'red', 'black', 'green'];

/** Stripes show white on dark belts and ink on light ones, as in the app's BeltBadge. */
export const stripeColor = (belt: Belt) => (DARK.includes(belt) ? '#FFFFFF' : '#14161F');

export const beltName = (belt: Belt) => `${belt.charAt(0).toUpperCase()}${belt.slice(1)}`;
