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
        'w-fit rounded-4xl fixed top-0 left-1/2 -translate-x-1/2 z-10 text-sky-950',
        'transition-all mx-auto p-4 md:p-6',
        'bg-transparent border border-sky-950/0',
        scrollY > 0 &&
          'bg-sky-900/75 p-4 md:p-6 mt-8 backdrop-blur border-sky-900 text-white',
      )}
    >
      <div className={cn('flex gap-3', 'max-w-7xl w-fit', 'mx-auto')}>
        {navbarLinks.map((link, i) => {
          return (
            <Link key={'navbar-link-' + i} href={link.href}>
              <Button variant={'ghost'} className='hover:bg-sky-950/50'>
                {link.text}
              </Button>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Navbar;
