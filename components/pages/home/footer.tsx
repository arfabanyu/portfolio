import { Button } from '@/components/ui/button';
import { socialMediaData } from '@/data/social-media';
import { cn } from '@/lib/utils';
import { ArrowUpRight } from 'lucide-react';
const Footer = () => {
  return (
    <footer
      className='relative h-screen grid place-content-end bg-slate-950 pt-24 overflow-hidden isolate bg-linear-to-b from-slate-950 via-25% via-sky-500 to-sky-300  text-sky-950'
      id='footer'
    >
      <div className='container pb-24 md:pb-0 z-10'>
        <div className='grid grid-cols-2 md:grid-cols-1 w-fit mx-auto '>
          <p className='text-7xl md:text-9xl text-sky-50 font-display'>
            Let&apos;s Talk
          </p>
          <div className='grid w-full md:px-8 mt-4 h-fit justify-end md:justify-center'>
            <div
              className={cn(
                'flex flex-col md:flex-row justify-between',
                'w-fit gap-x-8',
              )}
            >
              {socialMediaData.map((item, i) => {
                return (
                  <a
                    key={'link-' + i}
                    href={item.href}
                    target='_blank'
                    rel='noopener noreferrer'
                  >
                    <Button
                      variant={'link'}
                      className={
                        'font-body text-lg px-0 h-fit text-sky-50 cursor-pointer'
                      }
                    >
                      {/* <item.icon className='size-5' /> */}
                      {item.text} <ArrowUpRight />
                    </Button>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className='relative w-full rounded-t-2xl -z-10'>
        <h3 className='font-display text-[clamp(2rem,31vw,100rem)] leading-[clamp(2rem,40vw,25rem)] text-center mx-auto select-none'>
          Banyu
        </h3>
      </div>

      <p className='container text-sm text-center py-6'>
        © {new Date().getFullYear()} Banyu. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
