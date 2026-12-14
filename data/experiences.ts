import { Experience } from '@/types/experience.types';

export const experiences: Experience[] = [
  {
    id: 'osis-smkn1-tik-member',
    role: 'Member of TIK Division',
    organization: 'Student Council of SMKN 1 Jakarta',
    organizationUrl: 'https://osismpk.smkn1jakarta.sch.id',
    type: 'organization',
    location: 'Jakarta, Indonesia',
    isOnGoing: false,
    date: {
      started: '2025-01',
      ended: '2025-10',
    },
    description:
      'Contributed to student organization activities, school events, and collaborative initiatives.',
  },
  {
    id: 'osis-smkn1-tik-leader',
    role: 'Head of TIK Division',
    organization: 'Student Council of SMKN 1 Jakarta',
    organizationUrl: 'https://osismpk.smkn1jakarta.sch.id',
    type: 'organization',
    location: 'Jakarta, Indonesia',
    isOnGoing: false,
    date: {
      started: '2025-10',
      ended: '2026-10',
    },
    description:
      'Contributed to student organization activities, school events, and collaborative initiatives.',
  },
  {
    id: 'morfotech-internship',
    role: 'Full-Stack Web Developer Intern',
    organization: 'Morfotech',
    organizationUrl: 'https://morfotech.id',
    type: 'internship',
    location: 'Jakarta, Indonesia',
    isOnGoing: false,
    date: {
      started: '2026-12',
      ended: '2027-03',
    },
    description:
      'Working on full-stack web development, collaborating with UI/UX and QA team members to build and maintain software solutions.',
  },
];
