/** Facts shared by the homepage sections (src/components/home/*). Keep prices and dates in step with pricing.astro. */

export const FREE_UNTIL = 'Free until March 31, 2027';
export const OFFER_LINE = `${FREE_UNTIL}, then free for up to 25 students. No credit card.`;

export const STORE_LINKS = {
  apple: 'https://apps.apple.com/us/app/beltmanager/id6820553419',
  google: 'https://play.google.com/store/apps/details?id=com.beltmanager.parent',
} as const;

/** The hero's clip. Its poster is the first screen's largest image, so the page preloads it. */
export const HERO_CLIP = {
  src: '/videos/home/take-attendance.mp4',
  poster: '/videos/home/take-attendance-poster.webp',
  alt: 'Taking attendance on a phone: tonight’s Kids Karate class is opened, the students who are there are tapped, and each one is saved as it is tapped. Demo school data.',
  phone: 'your',
  title: 'Taking attendance',
  steps: [
    { at: 0, label: "Open tonight's class" },
    { at: 2.37, label: "Tap who's here" },
    { at: 5.47, label: 'Saved as you go' },
  ],
} as const;

export const GROUP_CLIP = {
  src: '/videos/home/add-to-a-group.mp4',
  poster: '/videos/home/add-to-a-group-poster.webp',
  alt: 'A program group on a phone: Kids Karate is opened, its next class already expects 13 regulars, and the roster lists every one of them. Demo school data.',
  phone: 'your',
  title: 'Your program groups',
  steps: [
    { at: 0, label: 'Open the group' },
    { at: 2.4, label: 'The next class knows' },
    { at: 5.0, label: 'Every regular, listed' },
  ],
} as const;

export const PARENT_CLIP = {
  src: '/videos/home/parent-app.mp4',
  poster: '/videos/home/parent-app-poster.webp',
  alt: 'The parent app on a phone: a child’s belt and tonight’s class, then the parent checks in both of their children. Demo school data.',
  phone: "a parent's",
  title: 'Checking in',
  steps: [
    { at: 0, label: 'Open the app' },
    { at: 2.8, label: 'Tap Check in' },
    { at: 5.7, label: 'Both kids are in' },
  ],
} as const;

export const BELT_CLIP = {
  src: '/videos/home/belt-test.mp4',
  poster: '/videos/home/belt-test-poster.webp',
  alt: 'A belt test on a phone: Pass is tapped for a student, the new belt is awarded, and the promotion is recorded. Demo school data.',
  phone: 'your',
  title: 'Running a belt test',
  steps: [
    { at: 0, label: 'Tap Pass' },
    { at: 2.27, label: 'Award the belt' },
    { at: 4.17, label: "It's on their record" },
  ],
} as const;
