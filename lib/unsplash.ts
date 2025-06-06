import { createApi } from 'unsplash-js';
import type { ApiResponse } from 'unsplash-js/dist/helpers/response';
import type { Basic } from 'unsplash-js/dist/methods/photos/types';

const unsplashAccessKey = process.env.NEXT_PUBLIC_UNSPLASH_ACCESS_KEY;

let unsplash: ReturnType<typeof createApi> | null = null;

if (!unsplashAccessKey) {
  console.error(
    'Unsplash API key is missing. Please set NEXT_PUBLIC_UNSPLASH_ACCESS_KEY in .env.local. Unsplash features will be disabled.'
  );
} else {
  unsplash = createApi({
    accessKey: unsplashAccessKey,
  });
}

export interface UnsplashPhoto {
  id: string;
  url: string;
  alt: string | null;
  blurHash: string | null;
  attribution: {
    photographerName: string;
    photographerUrl: string;
    unsplashUrl: string;
  };
}

export async function searchUnsplashPhotos(
  query: string,
  perPage: number = 3
): Promise<UnsplashPhoto[]> {
  if (!unsplash) {
    console.warn('Unsplash client not initialized. Returning empty array.');
    return [];
  }

  try {
    const result: ApiResponse<{
      total: number;
      total_pages: number;
      results: Basic[];
    }> = await unsplash.search.getPhotos({
      query: query,
      page: 1,
      perPage: perPage,
      orientation: 'landscape', // Prefer landscape for product/banner images
    });

    if (result.errors) {
      console.error('Error fetching from Unsplash:', result.errors.join(', '));
      return [];
    }

    if (result.response && Array.isArray(result.response.results)) {
      return result.response.results.map((photo) => ({
        id: photo.id,
        url: photo.urls.regular, // Good general-purpose size
        alt: photo.alt_description || `Photo by ${photo.user.name} on Unsplash`,
        blurHash: photo.blur_hash,
        attribution: {
          photographerName: photo.user.name,
          photographerUrl: photo.user.links.html + '?utm_source=woodcrafts_store&utm_medium=referral',
          unsplashUrl: photo.links.html + '?utm_source=woodcrafts_store&utm_medium=referral',
        },
      }));
    }
    return [];
  } catch (error) {
    console.error('Failed to search Unsplash photos:', error);
    return [];
  }
}
