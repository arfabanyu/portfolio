import AboutSection from '@/components/pages/home/about';
import AchievementsSection from '@/components/pages/home/achievements';
import ExperienceSection from '@/components/pages/home/experience';
import Footer from '@/components/pages/home/footer';
import HeroSection from '@/components/pages/home/hero';
import Projects from '@/components/pages/home/projects';
import Navbar from '@/components/pages/navbar';

export default function Home() {
  return (
    <main>
      <div className='bg-gradient-primary'>
        <Navbar />
        <HeroSection />
      </div>
      {/* <Transition /> */}
      <Projects />
      <AchievementsSection />
      <AboutSection />
      <ExperienceSection />
      <Footer />
      {/* <Hero /> */}
    </main>
  );
}

function Transition() {
  return (
    <div className='px-6 pt-12 pb-18 flex w-full gap-10'>
      {Array.from({ length: 5 }, (value, i) => {
        return (
          <span
            className='inline-block font-black w-full whitespace-nowrap font-mono text-6xl'
            key={i}
          >
            ARFA BANYU{' '}
          </span>
        );
      })}
    </div>
  );
}
