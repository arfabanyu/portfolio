import { Separator } from '@/components/ui/separator';
import { awards } from '@/data/awards';
import { cn, formatDate } from '@/lib/utils';

const AwardsSection = () => {
  return (
    <section className='bg-slate-950 text-sky-100 py-24' id='awards'>
      <div className='container'>
        <h2 className='font-bold font-display text-[clamp(3.5rem,10vw,10rem)] leading-[clamp(3.5rem,10vw,8rem)] mb-6 md:mb-10'>
          <span className='md:hidden'>awards</span>
          <span className='hidden md:block'>achievements</span>
        </h2>
        <div className='grid md:grid-cols-2'>
          <ul className={cn('md:col-start-2 grid relative w-full')}>
            {awards.map((achievement) => {
              return (
                <li
                  key={achievement.id}
                  className='flex p-6 md:p-8 gap-6 md:gap-8 border-b-[0.5px]'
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
                    <p className='md:text-2xl'>{achievement.event}</p>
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
