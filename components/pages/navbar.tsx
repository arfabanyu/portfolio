'use client';
import { Button } from '@/components/ui/button';
import { navbarLinks } from '@/data/navbar';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';

const Navbar = () => {
  const [scrollY, setScrollY] = useState(0);
  useEffect(() => {
    function handleScroll() {
      setScrollY(window.scrollY);
    }
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  console.log(scrollY);
  return (
    <div
      className={cn(
        'w-fit rounded-xl fixed top-0 left-1/2 -translate-x-1/2 z-10 text-sky-950',
        'transition-all duration-500 mx-auto p-6 md:p-8',
        'bg-transparent border border-sky-950/0',
        scrollY > 0 &&
          'bg-sky-900/75 p-2 md:p-4 mt-4 md:mt-8 backdrop-blur border-sky-900 text-white',
      )}
    >
      <div className={cn('flex gap-1 md:gap-3', 'max-w-7xl w-fit', 'mx-auto')}>
        {navbarLinks.map((link, i) => {
          return (
            <Link key={'navbar-link-' + i} href={link.href}>
              <Button variant={'ghost'} className='hover:bg-sky-950/50'>
                <span className='hidden md:inline'>{link.text}</span>
                <link.icon className='md:hidden' />
              </Button>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Navbar;
