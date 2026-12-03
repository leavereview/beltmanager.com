// The US-worded app screens and loops used across the reworked pages, in one place so sizes and
// alt texts stay in step. Captured from the app with a fictional US demo school (Dec 2026):
// no real students or families. Files are 2x.
//
// The dashboard, student profile, belt test and attendance screens and both loops were
// recaptured on 2 Dec 2026 with the app's US dates fix (leavereview/beltmanager#610): "Ready to
// test", "Belt test readiness" (a Green → Blue student, so it reads the right way beside the
// TKD, judo and BJJ ladders), "10:00 AM", "Saved 7:24 AM". The students list, the weekly
// schedule (next week's, so every class shows its regulars) and the parent portal's RSVP card and
// loop followed on 3 Dec 2026 (Ethan's card again reads Green → Blue). The curriculum, parent-app,
// students-list and schedule screens name the demo school's karate groups: on other style pages,
// caption them as the demo school's or use another screen.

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
    height: 764,
    alt: 'The BeltManager dashboard: active and trial students, students ready for their next belt, who is in today and attendance over the last 30 days',
    device: 'browser',
  },
  studentProfile: {
    src: '/images/app/us/student-profile.webp',
    width: 820,
    height: 450,
    alt: 'A student’s readiness for their next belt: days at their belt, classes since their last promotion and techniques ready',
    device: 'browser',
  },
  beltTest: {
    src: '/images/app/us/belt-test.webp',
    width: 2000,
    height: 1528,
    alt: 'A belt test: the students taking part, each with their current and next belt and a pass or not-passed button',
    device: 'browser',
  },
  familyAccount: {
    src: '/images/app/us/family-account.webp',
    width: 1660,
    height: 1250,
    alt: 'A family account: the parent, the children who train and the family’s sibling discount',
    device: 'browser',
  },
  curriculum: {
    src: '/images/app/us/curriculum.webp',
    width: 1660,
    height: 1956,
    alt: 'Rank setup for the demo school’s karate syllabus: each belt in order, with the time and classes needed and the techniques to learn',
    device: 'browser',
  },
  memberships: {
    src: '/images/app/us/memberships.webp',
    width: 2000,
    height: 1250,
    alt: 'Membership plans, each with its monthly price in US dollars and the groups it covers',
    device: 'browser',
  },
  billingRevenue: {
    src: '/images/app/us/billing-revenue.webp',
    width: 1074,
    height: 676,
    alt: 'The revenue report: what was collected each month, in US dollars',
    device: 'browser',
  },
  attendancePhone: {
    src: '/images/app/us/attendance-phone.webp',
    width: 780,
    height: 1358,
    alt: 'Taking attendance on a phone: the class’s regulars are already listed, with each family’s RSVP',
    device: 'phone',
  },
  studentsList: {
    src: '/images/app/us/students-list.webp',
    width: 2000,
    height: 1475,
    alt: 'The students list: each student’s belt, groups, date of birth, parent or guardian, whether tuition is paid up and who is ready to test',
    device: 'browser',
  },
  weeklySchedule: {
    src: '/images/app/us/weekly-schedule.webp',
    width: 2000,
    height: 1850,
    alt: 'The weekly schedule: each day’s classes with their times, venue and how many regulars are expected',
    device: 'browser',
  },
  parentRsvp: {
    src: '/images/app/us/parent-rsvp.webp',
    width: 780,
    height: 1688,
    alt: 'The parent portal on a phone: a child’s upcoming classes, each answered Attending or Not attending',
    device: 'phone',
  },
  parentApp: {
    src: '/images/app/us/parent-app.webp',
    width: 780,
    height: 1100,
    alt: 'The parent portal on a phone: a child’s belt and the techniques they are working on for their next one',
    device: 'phone',
  },
} satisfies Record<string, Screen>;

export const LOOPS = {
  attendance: {
    name: 'attendance-phone',
    width: 780,
    height: 1358,
    label: 'An instructor taking attendance on a phone, tapping each student who is there',
  },
  beltTest: {
    name: 'belt-test',
    width: 1600,
    height: 1000,
    label: 'Students who are ready for their next belt being added to an upcoming belt test',
  },
  rsvp: {
    name: 'rsvp-phone',
    width: 780,
    height: 1688,
    label: 'A parent answering Attending for two classes, then Not attending for a third with the reason Unwell or injured',
  },
} satisfies Record<string, Loop>;
