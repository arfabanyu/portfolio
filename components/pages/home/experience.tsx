'use client';
import Timeline from '@mui/lab/Timeline';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';
import TimelineOppositeContent, {
  timelineOppositeContentClasses,
} from '@mui/lab/TimelineOppositeContent';
import { cn, formatDateRange } from '@/lib/utils';
import { experiences } from '@/data/experiences';
import { Separator } from '@/components/ui/separator';

const Experience = () => {
  return (
    <section className='bg-slate-950 text-sky-100 py-24' id='experience'>
      <div className='container'>
        <h2 className='text-6xl font-bold font-display md:text-[clamp(3.5rem,10vw,10rem)] leading-38 md:mb-10'>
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
                className='hidden md:block'
              >
                <p className='text-sm text-muted-foreground'>
                  {formatDateRange(
                    exp.date.started,
                    exp.date.ended,
                    exp.isOnGoing,
                  )}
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
                }}
              >
                <div
                  className={cn(
                    'flex max-w-3xl p-6 md:p-8 gap-6 md:gap-8 border-b-[0.5px]',
                    i === 0 && 'border-t',
                  )}
                >
                  <div className='w-full'>
                    <p className='text-xs text-nowrap text-muted-foreground md:hidden'>
                      {formatDateRange(
                        exp.date.started,
                        exp.date.ended,
                        exp.isOnGoing,
                      )}
                    </p>
                    <p className='md:text-2xl font-norma'>{exp.role}</p>
                    <a href={exp.organizationUrl} className='text-xs md:text-base text-sky-500 block'>
                      {exp.organization}
                    </a>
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
              className='hidden md:block'
            >
              <p className='text-sm text-muted-foreground'>
                <span className='hidden md:inline'>coming</span> soon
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
                m: 'auto 0',
              }}
            ><p className='text-sm text-muted-foreground md:hidden ml-6'>coming soon</p></TimelineContent>
          </TimelineItem>
        </Timeline>
      </div>
    </section>
  );
};
export default Experience;
