'use client';
import { formatDateRange } from '@/lib/utils';
import { Repo } from '@/types/repo.types';
import { ChevronDown } from 'lucide-react';
import { useEffect, useState } from 'react';

const Projects = () => {
  return (
    <section className='bg-slate-950 text-sky-100 pb-24' id='projects'>
      <div className='container space-y-10'>
        <div className='grid pt-2 gap-24'>
          <p className='uppercase font-body mx-auto text-sm font-bold'>
            Explore my project <br />
            <ChevronDown className='mx-auto' />
          </p>
          <h2 className='text-[clamp(3.5rem,10vw,10rem)] leading-none font-display text-center'>
            selected works
          </h2>
        </div>
        <div className='grid gap-6 md:gap-8'>
          <Repos />
        </div>
      </div>
    </section>
  );
};

const Repos = () => {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function getRepos() {
      try {
        const response = await fetch('/api/github/repos', {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Error ${response.status}`);
        }

        setRepos(await response.json());
      } catch (err) {
        if (err instanceof Error && err.name !== 'AbortError') {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    }

    getRepos();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    async function logAllRepositoryIds() {
      try {
        const response = await fetch('/api/github/repos/all');

        if (!response.ok) {
          throw new Error(`Error ${response.status}`);
        }

        const repositories = await response.json();
        console.table(
          repositories.map(
            (repo: { id: number; name: string; private: boolean }) => ({
              id: repo.id,
              name: repo.name,
              private: repo.private,
            }),
          ),
        );
      } catch (err) {
        console.error(err);
      }
    }

    logAllRepositoryIds();
  }, []);

  console.log(repos);

  if (loading) return null;
  if (error) return <p className='text-center text-red-400'>{error}</p>;

  return repos.map((project) => {
    const projectDateRange = formatDateRange(
      project.date.started,
      project.date.ended,
      project.isOnGoing,
    );

    return (
      <div
        key={project.id}
        className='grid md:grid-cols-[0.7fr_1.3fr_1fr] gap-6 md:gap-8 mx-auto w-full'
      >
        <div className='md:text-right'>
          <h3 className='text-lg font-semibold'>{project.displayName}</h3>
          <p className='text-gray-400 max-w-xl'>
            {project.category}, {projectDateRange}
          </p>
        </div>
        <div>
          <video
            src={project.videoSrc}
            autoPlay
            muted
            playsInline
            loop
            poster={project.thumbnailSrc}
            preload='metadata'
            className='rounded'
          />
        </div>
        <div>
          <p>
            {project.description ??
              'Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt asperiores vel, inventore eum assumenda, optio eius, voluptatum debitis quo minus dignissimos dolore! Et nesciunt mollitia, quidem impedit quisquam assumenda ex.'}
          </p>
        </div>
      </div>
    );
  });
};

export default Projects;
