import { Separator } from '@/components/ui/separator';
import { cn, formatDate } from '@/lib/utils';

type AwardsSection = {
  id: string;
  title: string;
  event: string;
  date: string;
  category: string;
  description: string;
};

const achievements: AwardsSection[] = [
  {
    id: 'game-jam-2026',
    title: '3rd Place',
    event: 'Haven Club Game Jam',
    date: '2026-11',
    category: 'Competition',
    description: '...',
  },
  {
    id: 'jia-2026',
    title: 'Top 3',
    event: 'Jakarta Innovation Awards',
    date: '2026-08',
    category: 'Competition',
    description: '...',
  },
];

const AwardsSection = () => {
  return (
    <section className='bg-slate-950 text-sky-100 py-24' id='awards'>
      <div className='container'>
        <h2 className='font-bold font-display text-[clamp(3.5rem,10vw,10rem)] lading-[clamp(3.5rem,10vw,8rem)] mb-6 md:mb-10'>
          <span className='md:hidden'>Awards</span>
          <span className='hidden md:block'>Achievements</span>
        </h2>
        <div className='grid md:grid-cols-2'>
          <ul className={cn('md:col-start-2 grid relative w-full')}>
            {achievements.map((achievement) => {
              return (
                <li
                  key={achievement.id}
                  className='flex p-6 md:p-8 gap-6 md:gap-8 border-y -mt-px'
                >
                  <p className='text-sm text-muted-foreground'>
                    {formatDate(new Date(achievement.date))
                      .split(' ')
                      .map((word, i) => (
                        <span className='block' key={word + '-' + i}>
                          {word}
                        </span>
                      ))}
                  </p>
                  <Separator orientation='vertical' />
                  <div className=''>
                    <p className='text-sky-500'>{achievement.title}</p>
                    <p className='text-2xl'>{achievement.event}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default AwardsSection;
