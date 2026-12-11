export async function GET() {
  const token = process.env.NEXT_PUBLIC_GITHUB_PERSONAL_ACCESS_TOKEN;

  if (!token) {
    return Response.json(
      { error: 'GITHUB_PERSONAL_ACCESS_TOKEN belum disetel' },
      { status: 500 },
    );
  }

  try {
    const repositories = [];

    for (let page = 1; ; page++) {
      const response = await fetch(
        `https://api.github.com/user/repos?per_page=100&sort=pushed&affiliation=owner,collaborator&page=${page}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: 'application/vnd.github+json',
          },
          cache: 'no-store',
        },
      );

      if (!response.ok) {
        throw new Error(`Gagal mengambil repository: ${response.status}`);
      }

      const pageRepositories = await response.json();
      repositories.push(...pageRepositories);

      if (pageRepositories.length < 100) break;
    }

    return Response.json(
      repositories.map(
        (repository: { id: number; name: string; private: boolean }) => ({
          id: repository.id,
          name: repository.name,
          private: repository.private,
        }),
      ),
    );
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
