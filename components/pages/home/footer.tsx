import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { socialMediaData } from '@/data/social-media';
import { cn } from '@/lib/utils';
import { ArrowUpRight } from 'lucide-react';
const socialLinks = [
  {
    label: 'GitHub',
    href: 'https://github.com/USERNAME',
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/USERNAME',
  },
  {
    label: 'Instagram',
    href: 'https://instagram.com/USERNAME',
  },
];
const Footer = () => {
  return (
    <footer className='relative bg-slate-950 pt-24 overflow-hidden' id='footer'>
      <div className='container pb-24'>
        <div className='grid w-fit mx-auto text-sky-50'>
          <p className='text-6xl md:text-9xl font-display'>Let&apos;s Talk</p>
          <div
            className={cn(
              'flex flex-col md:flex-row justify-between',
              'max-w-7xl mx-auto mt-4 w-full h-fit px-8',
            )}
          >
            {socialMediaData.map((item, i) => {
              return (
                <a
                  key={'link-' + i}
                  href={item.href}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='mx-auto'
                >
                  <Button
                    variant={'link'}
                    className={'font-body text-lg px-0 h-fit text-sky-50'}
                  >
                    <item.icon className='size-5'/>
                    {item.text}
                  </Button>
                </a>
              );
            })}
          </div>
        </div>

        {/* <Separator className='my-12 bg-slate-800' /> */}
      </div>
      <div>
        <div className='relative w-full rounded-t-2xl'>
          <h3 className='translate-y- font-display text-[26.3em] leading-72 text-slate-900 text-center mx-auto select-none'>
            Ban<span className='relative text-[19.6rem] bottom-14'>y</span>u
          </h3>
        </div>
      </div>
      <div
        className={cn(
          'flex text-sm text-muted-foreground justify-between max-w-7xl mx-auto px-8 mb-8',
        )}
      >
        <p>© {new Date().getFullYear()} Banyu. All rights reserved.</p>

        <a href='#home' className='hover:text-sky-400'>
          Back to top ↑
        </a>
      </div>
    </footer>
  );
};

export default Footer;
