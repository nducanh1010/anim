import { createApi } from 'unsplash-js';

const accessKey = process.env.UNSPLASH_ACCESS_KEY || process.env.NEXT_PUBLIC_UNSPLASH_ACCESS_KEY || '';

export const unsplash = createApi({
  accessKey,
  fetch: globalThis.fetch,
});

export interface PublicPhotoResult {
  id: string;
  url: string;
  thumb: string;
  alt: string;
  authorName: string;
  authorUrl: string;
}

/**
 * Search public photos via unsplash-js openapi-fetch
 */
export async function searchPublicPhotos(query: string, count: number = 10): Promise<PublicPhotoResult[]> {
  if (!accessKey) {
    // Fallback: Return curated CDN placeholder images when API key is not configured
    return Array.from({ length: count }).map((_, idx) => ({
      id: `unsplash-sample-${idx + 1}`,
      url: `https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80&sig=${idx}`,
      thumb: `https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=300&q=80&sig=${idx}`,
      alt: `${query} photo ${idx + 1}`,
      authorName: 'Unsplash Community',
      authorUrl: 'https://unsplash.com',
    }));
  }

  const { data, error } = await unsplash.GET('/search/photos', {
    params: {
      query: {
        query,
        page: 1,
        per_page: count,
        orientation: 'landscape',
      },
    },
  });

  if (error || !data) {
    console.error('Unsplash API error:', error);
    return [];
  }

  return (data.results || []).map((photo) => ({
    id: photo.id,
    url: photo.urls.regular,
    thumb: photo.urls.small,
    alt: photo.description || query,
    authorName: photo.user?.name || 'Unknown Photographer',
    authorUrl: photo.user?.links?.html || 'https://unsplash.com',
  }));
}
