import { Button } from '@/components/ui/button';
import { socialMediaData } from '@/data/social-media';
import { cn } from '@/lib/utils';
import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

const HeroSection = () => {
  return (
    <section
      className='pb-7 bg-gradient-primary pt-24 md:pt-32 min-h-fit md:h-[calc(100vh-3.5rem)] '
      id='hero'
    >
      <div className={cn('grid gap-2 md:gap-6 space-y-2', 'container')}>
        <div className=''>
          <p className='font-display text-2xl md:text-3xl'>
            Hi, <br />I am Banyu
          </p>
        </div>
        <div>
          <h1 className='font-display text-[clamp(3.5rem,10vw,10rem)] leading-[clamp(3.5rem,10vw,8rem)] font-black text-nowrap'>
            <span className='-ml-1 md:-ml-2'>Full-Stack</span>
            <br />
            Web <span className='md:hidden'>Dev</span>
            <span className='hidden md:inline'>Developer</span>
          </h1>
        </div>
        <div className='grid md:grid-cols-3 gap-y-4 md:gap-y-6 gap-x-16 font-body'>
          <p>
            Jakarta-based software developer who&apos;s been building Studemon,
            a student platform used by 1,600+ students and 120+ teachers at my
            school.
          </p>
          <div
            className={cn(
              'grid grid-cols-2 gap-x-4',
              'max-w-7xl w-full md:w-fit h-fit',
            )}
          >
            {socialMediaData.map((item, i) => {
              return (
                <a
                  key={'link-' + i}
                  href={item.href}
                  target='_blank'
                  rel='noopener noreferrer'
                  className=''
                >
                  <Button
                    variant={'link'}
                    className={'font-body px-0 h-fit text-sky-950 text-lg'}
                  >
                    {item.text} <ArrowUpRight />
                  </Button>
                </a>
              );
            })}
          </div>
          {/* <a href=''>
            <Button size={'lg'} className={'bg-orange-500'}>Download CV</Button>{' '}
          </a> */}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
