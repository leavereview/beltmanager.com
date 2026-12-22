/** The product demos on YouTube, one cut per market, and their VideoObject schema. */
export const DEMO_VIDEOS = {
  us: {
    id: '57R_T-uz91E',
    title: 'BeltManager: martial arts school software, 70-second demo',
    description:
      'A 70-second tour of BeltManager: import students from a spreadsheet, add them to a group once so every class knows who is coming, take attendance, run a belt test and check kids in with the parent app.',
    poster: '/images/app/demo-video-poster-us.webp',
    /** Our own copy, so one tap starts it on an iPhone. */
    src: '/videos/beltmanager-demo-us.mp4',
    uploadDate: '2026-12-03',
    duration: 'PT1M7S',
  },
  uk: {
    id: 'xfVpSUjJu1I',
    title: 'BeltManager: martial arts school software, 90-second demo',
    description:
      'A 70-second tour of BeltManager: import students from a spreadsheet, add them to a group once so every class knows who is coming, take the register, run a grading and check kids in with the parent app.',
    poster: '/images/app/demo-video-poster.webp',
    src: '/videos/beltmanager-demo-uk.mp4',
    uploadDate: '2026-11-27',
    duration: 'PT1M10S',
  },
} as const;

type DemoVideo = (typeof DEMO_VIDEOS)[keyof typeof DEMO_VIDEOS];

export const demoVideoSchema = (video: DemoVideo) => ({
  '@context': 'https://schema.org',
  '@type': 'VideoObject',
  name: video.title,
  description: video.description,
  thumbnailUrl: `https://beltmanager.com${video.poster}`,
  uploadDate: video.uploadDate,
  duration: video.duration,
  embedUrl: `https://www.youtube-nocookie.com/embed/${video.id}`,
  contentUrl: `https://www.youtube.com/watch?v=${video.id}`,
});
