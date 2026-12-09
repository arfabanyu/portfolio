import { Button } from '@/components/ui/button';
import { socialMediaData } from '@/data/social-media';
import { cn } from '@/lib/utils';

const HeroSection = () => {
  const githubProfileData = [
    { total: 31, dataText: 'Repositories', padding: 'pl-0' },
    { total: 421, dataText: 'Contributions', padding: 'pl-4' },
    { total: 1200, dataText: 'Commits', padding: 'pl-12' },
  ];
  return (
    <section className='pb-24 bg-gradient-primary pt-24' id='hero'>
      <div className={cn('grid gap-6', 'container')}>
        <div className=''>
          <p className='font-display text-3xl'>
            Hi, <br />I am Banyu
          </p>
        </div>
        <div>
          <h1 className='font-display text-[9rem] leading-32 font-black'>
            <span className='-ml-2'>Full-Stack</span> <br />
            Web Developer
          </h1>
        </div>
        <div className='grid grid-cols-3 gap-16 font-body mt-6'>
          <p>
            I am a Jakarta-based software developer focused on building
            functional, thoughtful web applications.
          </p>
          <p>
            Driven by curiosity, I explore software engineering,
            problem-solving, and the ideas behind the things I build.
          </p>
          <div
            className={cn('grid grid-cols-2 gap-x-4', 'max-w-7xl w-fit h-fit')}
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
                    className={'font-body px-0 h-fit text-sky-950'}
                  >
                    <item.icon />
                    {item.text}
                  </Button>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
