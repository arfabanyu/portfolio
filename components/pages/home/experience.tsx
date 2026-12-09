'use client';
import { Separator } from '@/components/ui/separator';
import Timeline from '@mui/lab/Timeline';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';
import TimelineOppositeContent, {
  timelineOppositeContentClasses,
} from '@mui/lab/TimelineOppositeContent';
import { cn, formatDate } from '@/lib/utils';

type ExperienceSection = {
  id: string;
  role: string;
  organization: string;
  organizationUrl?: string;

  type: 'internship' | 'employment' | 'organization';
  location?: string;

  startDate: string;
  endDate: string | null;
  description: string;

  responsibilities: string[];
  technologies?: string[];
  achievements?: string[];

  credentialUrl?: string;
};

const experiences: ExperienceSection[] = [
  {
    id: 'morfotech-internship',
    role: 'Full-Stack Web Developer Intern',
    organization: 'Morfotech',
    organizationUrl: 'https://morfotech.id',
    type: 'internship',
    location: 'Jakarta, Indonesia',
    startDate: '2026-12',
    endDate: '2027-03',
    description: '',
    responsibilities: [],
    technologies: [],
    achievements: [],
    credentialUrl: undefined,
  },
  {
    id: 'morfotech-intrnship',
    role: 'Full-Stack Web Developer Intern',
    organization: 'Morfotech',
    organizationUrl: 'https://morfotech.id',
    type: 'internship',
    location: 'Jakarta, Indonesia',
    startDate: '2026-12',
    endDate: '2027-03',
    description: '',
    responsibilities: [],
    technologies: [],
    achievements: [],
    credentialUrl: undefined,
  },
  {
    id: 'morfotech-intrn',
    role: 'Full-Stack Web Developer Intern',
    organization: 'Morfotech',
    organizationUrl: 'https://morfotech.id',
    type: 'internship',
    location: 'Jakarta, Indonesia',
    startDate: '2026-12',
    endDate: '2027-03',
    description: '',
    responsibilities: [],
    technologies: [],
    achievements: [],
    credentialUrl: undefined,
  },
  {
    id: 'morfotech-trnip',
    role: 'Full-Stack Web Developer Intern',
    organization: 'Morfotech',
    organizationUrl: 'https://morfotech.id',
    type: 'internship',
    location: 'Jakarta, Indonesia',
    startDate: '2026-12',
    endDate: '2027-03',
    description: '',
    responsibilities: [],
    technologies: [],
    achievements: [],
    credentialUrl: undefined,
  },
  {
    id: 'mortech-intrnip',
    role: 'Full-Stack Web Developer Intern',
    organization: 'Morfotech',
    organizationUrl: 'https://morfotech.id',
    type: 'internship',
    location: 'Jakarta, Indonesia',
    startDate: '2026-12',
    endDate: '2027-03',
    description: '',
    responsibilities: [],
    technologies: [],
    achievements: [],
    credentialUrl: undefined,
  },
];

const ExperienceSection = () => {
  return (
    <section className='bg-slate-950 text-sky-100 py-24' id='experience'>
      <div className='container'>
        <h2 className='text-6xl font-bold font-display md:text-[clamp(3.5rem,10vw,10rem)] leading-38 mb-10'>
          Journey
        </h2>

        <Timeline
          position='right'
          sx={{
            [`& .${timelineOppositeContentClasses.root}`]: {
              flex: 0.2,
            },
            p: '0',
          }}
        >
          {experiences.map((exp, i) => (
            <TimelineItem key={exp.id} sx={{ pr: '0' }}>
              <TimelineOppositeContent
                sx={{
                  m: 'auto 0',
                  pl: '0',
                }}
              >
                <p className='text-sm text-muted-foreground'>
                  {formatDate(new Date(exp.startDate))} <br />
                  {exp.endDate ? formatDate(new Date(exp.endDate)) : 'Present'}
                </p>
              </TimelineOppositeContent>
              <TimelineSeparator>
                <TimelineConnector />
                <TimelineDot color='primary' />
                <TimelineConnector />
              </TimelineSeparator>
              <TimelineContent
                sx={{
                  pr: '0',
                  pt: i === 0 ? '2rem' : '0',
                  pb: '0',
                  m: 'auto 0',
                  mt: '-1px',
                }}
              >
                <div
                  className={cn(
                    'flex w-full items-center col-start-2 border-y p-6 md:p-8 space-y-2',
                  )}
                >
                  <div className='text-nowrap'></div>
                  <div className='w-full'>
                    <a href={exp.organizationUrl} className='text-3xl'>
                      {exp.organization}
                    </a>
                    <p className='text-sky-500'>{exp.role}</p>
                  </div>
                </div>
              </TimelineContent>
            </TimelineItem>
          ))}
          <TimelineItem sx={{ pr: '0' }}>
            <TimelineOppositeContent
              sx={{
                m: 'auto 0',
                pl: '0',
              }}
            >
              <p className='text-sm text-muted-foreground'>coming soon</p>
            </TimelineOppositeContent>
            <TimelineSeparator>
              <TimelineConnector />
              <TimelineDot color='primary' />
              <TimelineConnector />
            </TimelineSeparator>
            <TimelineContent
              sx={{
                pr: '0',
                m: 'auto 0',
              }}
            ></TimelineContent>
          </TimelineItem>
        </Timeline>
      </div>
    </section>
  );
};
export default ExperienceSection;
