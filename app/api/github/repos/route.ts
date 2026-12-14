import { getSelectedRepos } from '@/lib/github';

export async function GET() {
  try {
    return Response.json(await getSelectedRepos());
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
