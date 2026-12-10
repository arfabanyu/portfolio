import Image from 'next/image';

const AboutSection = () => {
  const photos = [
    { src: '/about/banyu-2.jpeg', alt: 'Banyu-2' },
    { src: '/about/banyu-1.jpeg', alt: 'Banyu-1' },
    { src: '/about/banyu-3.jpeg', alt: 'Banyu-3' },
    { src: '/about/banyu-4.jpeg', alt: 'Banyu-4' },
    { src: '/about/banyu-5.jpeg', alt: 'Banyu-5' },
  ];

  const bornIn = new Date(2008, 12, 4);
  const now = new Date();
  return (
    <div className='bg-slate-950 text-sky-100 py-24' id='about'>
      <div className='container '>
        <h2 className='text-[clamp(3.5rem,10vw,10rem)] lading-[clamp(3.5rem,10vw,8rem)] mb-6 md:mb-10 font-display my-auto '>
          <span>a</span>
          <span>b</span>
          <span>o</span>
          <span>u</span>
          <span>t</span>
          <span> </span>
          <span>m</span>
          <span>e</span>
        </h2>
        <div className='flex flex-col md:flex-row gap-6 md:gap-8'>
          <div className='grid grid-cols-2 gap-3 overflow-hidden md:h-96 aspect-square w-full'>
            <div className='relative'>
              <Image
                src={photos[0].src}
                alt={photos[0].alt}
                fill
                sizes='(max-width: 768px) 100vw, 50vw'
                className='object-cover md:grayscale rounded-lg hover:grayscale-0 transition-all'
              />
            </div>
            {/* Bagian atas */}
            <div className='grid grid-rows-2 gap-3'>
              {/* Foto kiri atas */}
              <div className='relative'>
                <Image
                  src={photos[1].src}
                  alt={photos[1].alt}
                  fill
                  sizes='(max-width: 768px) 60vw, 35vw'
                  className='object-cover md:grayscale rounded-lg hover:grayscale-0 transition-all'
                />
              </div>

              {/* Dua foto kanan dan pembagian bawah */}
              <div className='grid grid-cols-2 gap-3'>
                {/* Foto kanan atas */}
                <div className='relative'>
                  <Image
                    src={photos[2].src}
                    alt={photos[2].alt}
                    fill
                    sizes='(max-width: 768px) 38vw, 20vw'
                    className='object-cover md:grayscale rounded-lg hover:grayscale-0 transition-all'
                  />
                </div>

                {/* Dua foto kanan bawah */}
                <div className='grid grid-rows-2 gap-3'>
                  <div className='relative'>
                    <Image
                      src={photos[3].src}
                      alt={photos[3].alt}
                      fill
                      sizes='(max-width: 768px) 19vw, 10vw'
                      className='object-cover md:grayscale rounded-lg hover:grayscale-0 transition-allobject-top'
                    />
                  </div>

                  <div className='relative'>
                    <Image
                      src={photos[4].src}
                      alt={photos[4].alt}
                      fill
                      sizes='(max-width: 768px) 19vw, 10vw'
                      className='object-cover md:grayscale rounded-lg hover:grayscale-0 transition-all'
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Foto bawah */}
          </div>
          <div className='w-full'>
            <div className='space-y-6 md:space-y-8 gap-6 md:gap-8 tracking-wide text-muted-foreground text-justify'>
              <p className='md:text-2xl max-w-2xl'>
                Hi! I&apos;m{' '}
                <strong className='text-sky-100 font-semibold'>Banyu</strong>, a{' '}
                {now.getFullYear() - bornIn.getFullYear()}-year-old student from
                Jakarta, Indonesia, currently studying{' '}
                <strong className='text-sky-100 font-medium'>
                  Software Engineering
                </strong>{' '}
                at SMK Negeri 1 Jakarta. I&apos;m interested in many areas of
                technology, from{' '}
                <strong className='text-sky-100 font-medium'>
                  software development
                </strong>{' '}
                and{' '}
                <strong className='text-sky-100 font-medium'>
                  system design
                </strong>{' '}
                to{' '}
                <strong className='text-sky-100 font-medium'>algorithms</strong>
                , and{' '}
                <strong className='text-sky-100 font-medium'>
                  game development
                </strong>
                .
              </p>
              <div className='grid md:grid-cols-2 gap-8'>
                <p className='text-sm max-w-sm leading-relaxed'>
                  I enjoy exploring how things work, understanding the logic
                  behind them, and figuring out different ways to solve
                  problems. Sometimes, that curiosity takes me down rabbit
                  holes, exploring concepts or topics that I initially knew very
                  little about.
                </p>
                <p className='text-xs md:text-sm max-w-sm leading-relaxed'>
                  Outside of programming, I enjoy drawing, watching anime,
                  reading manwha, playing games, and more. I also find myself
                  interested in topics beyond technology, from psychology and
                  human behavior to philosophy and the way people think. I
                  simply enjoy looking at problems from different perspectives
                  and finding unexpected connections between ideas.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutSection;
