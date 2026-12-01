// The US-worded app screens and loops used across the reworked pages, in one place so sizes and
// alt texts stay in step. Captured from the app with a fictional US demo school (Dec 2026):
// no real students or families. Files are 2x.

export interface Screen {
  src: string;
  width: number;
  height: number;
  alt: string;
  device: 'browser' | 'phone';
}

export interface Loop {
  name: string;
  width: number;
  height: number;
  label: string;
}

export const SCREENS = {
  dashboard: {
    src: '/images/app/us/dashboard.webp',
    width: 2000,
    height: 1250,
    alt: 'The BeltManager dashboard: active students, who is ready for their next belt and recent attendance',
    device: 'browser',
  },
  students: {
    src: '/images/app/us/students.webp',
    width: 2000,
    height: 1250,
    alt: 'The students list, with each student’s belt, program group and family',
    device: 'browser',
  },
  studentProfile: {
    src: '/images/app/us/student-profile.webp',
    width: 2000,
    height: 1250,
    alt: 'A student’s record: current belt, readiness for the next belt and promotion history',
    device: 'browser',
  },
  beltTest: {
    src: '/images/app/us/belt-test.webp',
    width: 2000,
    height: 1250,
    alt: 'A belt test: the students taking part, each with their current and next belt',
    device: 'browser',
  },
  schedule: {
    src: '/images/app/us/schedule.webp',
    width: 2000,
    height: 1250,
    alt: 'The weekly class schedule',
    device: 'browser',
  },
  familyAccount: {
    src: '/images/app/us/family-account.webp',
    width: 2000,
    height: 1250,
    alt: 'A family account: brothers and sisters together under their parents',
    device: 'browser',
  },
  curriculum: {
    src: '/images/app/us/curriculum.webp',
    width: 2000,
    height: 1250,
    alt: 'The curriculum: the techniques and forms for each belt',
    device: 'browser',
  },
  memberships: {
    src: '/images/app/us/memberships.webp',
    width: 2000,
    height: 1250,
    alt: 'Membership plans',
    device: 'browser',
  },
  attendancePhone: {
    src: '/images/app/us/attendance-phone.webp',
    width: 780,
    height: 1688,
    alt: 'Taking attendance for a class on a phone',
    device: 'phone',
  },
  parentApp: {
    src: '/images/app/us/parent-app.webp',
    width: 780,
    height: 1688,
    alt: 'The parent portal on a phone: a child’s belt and upcoming classes',
    device: 'phone',
  },
  parentRsvp: {
    src: '/images/app/us/parent-rsvp.webp',
    width: 780,
    height: 1688,
    alt: 'The parent portal on a phone: answering Coming for the next class',
    device: 'phone',
  },
} satisfies Record<string, Screen>;

export const LOOPS = {
  attendance: {
    name: 'attendance-phone',
    width: 780,
    height: 1688,
    label: 'An instructor taking attendance on a phone, tapping each student who is there',
  },
  rsvp: {
    name: 'parent-rsvp',
    width: 780,
    height: 1688,
    label: 'A parent tapping Coming for their child’s next class in the parent portal',
  },
  beltTest: {
    name: 'belt-test',
    width: 2560,
    height: 1600,
    label: 'Students being added to an upcoming belt test, one by one',
  },
} satisfies Record<string, Loop>;
