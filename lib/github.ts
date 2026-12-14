import { selectedRepos } from '@/data/selected-repos';
import { Repo } from '@/types/repo.types';

export async function getSelectedRepos(): Promise<Repo[]> {
  const token = process.env.GITHUB_PERSONAL_ACCESS_TOKEN;

  if (!token) {
    throw new Error('GITHUB_PERSONAL_ACCESS_TOKEN belum disetel');
  }
  const sortedRepos = Object.entries(selectedRepos).sort(([, a], [, b]) => {
    if (a.isOnGoing !== b.isOnGoing) {
      return a.isOnGoing ? -1 : 1;
    }

    return b.date.started.localeCompare(a.date.started);
  });

  return Promise.all(
    sortedRepos.map(async ([repoId, project]) => {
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
export async function getAllRepos(): Promise<Repo[]> {
  const token = process.env.GITHUB_PERSONAL_ACCESS_TOKEN;

  if (!token) {
    throw new Error('GITHUB_PERSONAL_ACCESS_TOKEN belum disetel');
  }

  const response = await fetch(
    `https://api.github.com/user/repos?per_page=100&sort=pushed&affiliation=owner,collaborator&page=1`,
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
    throw new Error(`Gagal mengambil repositories`);
  }

  const repo = await response.json();

  return repo;
}
