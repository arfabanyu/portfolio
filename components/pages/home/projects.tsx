import { selectedRepos } from '@/data/selected-repos';
import { formatDateRange } from '@/lib/utils';
import { Repo } from '@/types/repo.types';
import { ChevronDown } from 'lucide-react';

export default async function Projects() {
  const repos = await getSelectedRepos();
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
          <div className='grid gap-6 md:gap-8'>
            {repos.map((project) => {
              const projectDateRange = formatDateRange(
                project.date.started,
                project.date.ended,
                project.isOnGoing,
              );

              return (
                <article
                  key={project.id}
                  className='grid md:grid-cols-[0.7fr_1.3fr_1fr] gap-6 md:gap-8'
                >
                  <div className='md:text-right'>
                    <h3 className='text-lg font-semibold'>
                      {project.displayName}
                    </h3>
                    <p className='text-gray-400'>
                      {project.category}, {projectDateRange}
                    </p>
                  </div>

                  {project.videoSrc ? (
                    <video
                      src={project.videoSrc}
                      muted
                      playsInline
                      loop
                      poster={project.thumbnailSrc}
                      preload='metadata'
                      className='rounded'
                    />
                  ) : (
                    <p>Project preview</p>
                  )}

                  <p>{project.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

async function getSelectedRepos(): Promise<Repo[]> {
  const token = process.env.GITHUB_PERSONAL_ACCESS_TOKEN;

  if (!token) {
    throw new Error('GITHUB_PERSONAL_ACCESS_TOKEN belum disetel');
  }

  return Promise.all(
    Object.entries(selectedRepos).map(async ([repoId, project]) => {
      const response = await fetch(
        `https://api.github.com/repositories/${repoId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: 'application/vnd.github+json',
          },
          next: {
            revalidate: 3600,
          },
        },
      );

      if (!response.ok) {
        throw new Error(`Gagal mengambil repository ${repoId}`);
      }

      const repo = await response.json();

      return { ...repo, ...project } as Repo;
    }),
  );
}
