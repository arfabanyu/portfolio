import Image from 'next/image';

const AboutSection = () => {
  const photos = [
    { src: '/about/banyu-2.jpeg', alt: 'Banyu-2' },
    { src: '/about/banyu-1.jpeg', alt: 'Banyu-1' },
    { src: '/about/banyu-3.jpeg', alt: 'Banyu-3' },
    { src: '/about/banyu-4.jpeg', alt: 'Banyu-4' },
    { src: '/about/banyu-5.jpeg', alt: 'Banyu-5' },
  ];

  return (
    <div className='bg-slate-950 text-sky-100 py-24' id='about'>
      <div className='container '>
        <h2 className='text-[clamp(3.5rem,10vw,10rem)] leading-[clamp(3.5rem,10vw,8rem)] mb-6 md:mb-10 font-display my-auto '>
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
          <div className='grid grid-cols-2 gap-3 overflow-hidden md:h-120 aspect-square w-full'>
            <div className='relative'>
              <Image
                src={photos[0].src}
                alt={photos[0].alt}
                fill
                loading='lazy'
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
                  loading='lazy'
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
                    loading='lazy'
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
                      loading='lazy'
                      sizes='(max-width: 768px) 19vw, 10vw'
                      className='object-cover md:grayscale rounded-lg hover:grayscale-0 transition-allobject-top'
                    />
                  </div>

                  <div className='relative'>
                    <Image
                      src={photos[4].src}
                      alt={photos[4].alt}
                      fill
                      loading='lazy'
                      sizes='(max-width: 768px) 19vw, 10vw'
                      className='object-cover md:grayscale rounded-lg hover:grayscale-0 transition-all'
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Foto bawah */}
          </div>
          <div className='w-full h-fit'>
            <div className='space-y-6 md:space-y-8 gap-6 md:gap-8 tracking-wide text-muted-foreground text-justify leading-relaxed'>
              <p>
                I&apos;m a Software Engineering student at SMK Negeri 1 Jakarta,
                based in Jakarta, Indonesia. I enjoy building software,
                exploring how systems work, and turning ideas into practical
                solutions. My interests span{' '}
                <strong>
                  software engineering, system design, algorithms, and game
                  development
                </strong>
                .
              </p>
              <p>
                I&apos;ve been building <strong>Studemon</strong>, a student
                development platform now used by 1,600+ students and 120+
                teachers at my school, which was recognized among the{' '}
                <strong>
                  Top 3 projects at the Jakarta Innovation Awards 2026
                </strong>
                . I&apos;ve also explored game development through a Godot
                project at Haven Club Game Jam Jakarta, where my team secured{' '}
                <strong>3rd place</strong>. Currently,{' '}
                <strong>
                  I&apos;m a Full-Stack Web Developer Intern at Morfotech
                </strong>
                , working on real-world software projects and learning how
                engineering works in a professional environment.
              </p>
              <p>
                Beyond programming, I enjoy drawing, playing games, watching
                anime, and exploring topics like psychology, human behavior, and
                philosophy. I&apos;m particularly interested in understanding
                how things work, questioning assumptions, and connecting ideas
                across different fields.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutSection;
