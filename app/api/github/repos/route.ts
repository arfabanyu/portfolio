import { selectedRepos } from '@/data/selected-repos';
import { Repo } from '@/types/repo.types';

export async function GET() {
  const token = process.env.NEXT_PUBLIC_GITHUB_PERSONAL_ACCESS_TOKEN;

  if (!token) {
    return Response.json(
      { error: 'GITHUB_PERSONAL_ACCESS_TOKEN belum disetel' },
      { status: 500 },
    );
  }

  try {
    const projects = await Promise.all(
      Object.entries(selectedRepos).map(async ([repoId, project]) => {
        const response = await fetch(
          `https://api.github.com/repositories/${repoId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              Accept: 'application/vnd.github+json',
            },
            cache: 'no-store',
          },
        );

        if (!response.ok) {
          throw new Error(
            `Gagal mengambil repository ${repoId}: ${response.status}`,
          );
        }

        const repo = await response.json();

        return { ...repo, ...project } as Repo;
      }),
    );

    return Response.json(projects);
  } catch (error) {
    return Response.json(
      {
        error:
          error instanceof Error ? error.message : 'Gagal mengambil project',
      },
      { status: 502 },
    );
  }
}
