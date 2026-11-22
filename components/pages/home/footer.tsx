import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { ArrowUpRight } from 'lucide-react';

type Award = {
  id: string;
  title: string;
  event: string;
  month: string;
  year: number;
  category: string;
  description: string;
};

const awards: Award[] = [
  {
    id: 'game-jam-2026',
    title: '3rd Place',
    event: 'Haven Club Game Jam',
    month: 'November',
    year: 2026,
    category: 'Competition',
    description: '...',
  },
];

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
        <div className='grid gap-12 lg:grid-cols-[1fr_0.6fr_0.6fr]'>
          <div className='max-w-xl'>
            <p className='mb-4 text-sm uppercase tracking-[0.25em] text-sky-400'>
              Have a project in mind?
            </p>

            <h2 className='font-display text-4xl leading-tight md:text-6xl'>
              Let&apos;s build something great.
            </h2>

            <a
              href='mailto:emailkamu@example.com'
              className='mt-8 inline-flex items-center gap-2 border-b border-sky-400 pb-1 text-lg text-sky-300 transition-colors hover:text-sky-100'
            >
              emailkamu@example.com
              <ArrowUpRight className='size-5' />
            </a>
          </div>

          <div>
            <p className='mb-5 text-sm uppercase tracking-[0.2em] text-slate-400'>
              Navigation
            </p>

            <nav className='flex flex-col gap-3'>
              <a href='#about' className='hover:text-sky-400'>
                About
              </a>
              <a href='#experience' className='hover:text-sky-400'>
                Experience
              </a>
              <a href='#projects' className='hover:text-sky-400'>
                Projects
              </a>
              <a href='#achievements' className='hover:text-sky-400'>
                Achievements
              </a>
            </nav>
          </div>

          <div>
            <p className='mb-5 text-sm uppercase tracking-[0.2em] text-slate-400'>
              Social
            </p>

            <div className='flex flex-col gap-3'>
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target='_blank'
                  rel='noreferrer'
                  className='inline-flex items-center gap-2 hover:text-sky-400'
                >
                  {link.label}
                  <ArrowUpRight className='size-4' />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* <Separator className='my-12 bg-slate-800' /> */}

        {/* <div className='flex flex-col justify-between gap-4 text-sm text-slate-400 sm:flex-row'>
          <p>© {new Date().getFullYear()} Banyu. All rights reserved.</p>

          <a href='#home' className='hover:text-sky-400'>
            Back to top ↑
          </a>
        </div> */}
      </div>
      <div className='relative w-full rounded-t-2xl'>
        <h3 className='translate-y- font-display text-[26.3em] leading-72 text-slate-900 text-center mx-auto'>
          Ban<span className='relative text-[19.6rem] bottom-14'>y</span>u
        </h3>
      </div>
    </footer>
  );
};

export default Footer;
