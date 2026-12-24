import { readFile } from 'node:fs/promises';
import type { APIRoute } from 'astro';
import { getGallery, mediaFiles, mediaPath } from '../../../../lib/gallery';

export async function getStaticPaths() {
  const works = await getGallery();
  return works.flatMap(work => mediaFiles(work).map(file => ({
    params: { id: work.id, file },
  })));
}

export const GET: APIRoute = async ({ params }) => {
  const bytes = await readFile(mediaPath(params.id!, params.file!));
  return new Response(new Uint8Array(bytes));
};
