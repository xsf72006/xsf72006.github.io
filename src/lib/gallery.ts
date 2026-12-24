import { getCollection, type CollectionEntry } from 'astro:content';
import { statSync } from 'node:fs';
import { join } from 'node:path';

export type Work = CollectionEntry<'gallery'>;
export type Language = 'en' | 'zh';

export const galleryPreview = process.env.GALLERY_PREVIEW === '1' && !process.env.CI;

export async function getGallery() {
  const works = await getCollection('gallery', ({ data }) => galleryPreview || !data.draft);
  return works.sort((a, b) => a.data.order - b.data.order || a.id.localeCompare(b.id));
}

export function galleryPath(lang: Language, id?: string) {
  return '/gallery/' + (lang === 'zh' ? 'zh/' : '') + (id ? id + '/' : '');
}

export function mediaUrl(id: string, file: string) {
  return '/gallery/' + id + '/media/' + file;
}

export function mediaPath(id: string, file: string) {
  return join(process.cwd(), 'src/artwork', id, file);
}

export function fileLabel(id: string, file: string) {
  const bytes = statSync(mediaPath(id, file)).size;
  const size = bytes < 1e6 ? Math.ceil(bytes / 1e3) + ' KB' : (bytes / 1e6).toFixed(1) + ' MB';
  return file.split('.').pop()?.toUpperCase() + ' · ' + size;
}

// Only these explicitly referenced files are ever copied to the static site.
export function mediaFiles({ data }: Work) {
  const files = new Set(['thumb.webp', 'art.webp']);
  if (data.reader) files.add('read.html');
  if (data.film) files.add(data.film.file);
  if (data.film?.poster) files.add(data.film.poster);
  for (const item of [...data.plates, ...data.editions]) files.add(item.file);
  return Array.from(files);
}
