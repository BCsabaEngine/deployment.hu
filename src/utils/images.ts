import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';
import type { MetaDataOpenGraph } from '~/types';

const localImages = import.meta.glob<{ default: ImageMetadata }>(
  '~/assets/images/**/*.{jpeg,jpg,png,tiff,webp,gif,svg,JPEG,JPG,PNG,TIFF,WEBP,GIF,SVG}'
);

/**
 * Resolves an `~/assets/images/…` path to its ImageMetadata; throws if there is no such file, so it fails the build.
 * Anything else (ImageMetadata, a URL, a `public/` path, `null`, `undefined`) is returned as it is.
 */
export const findImage = async (
  imagePath?: string | ImageMetadata | null
): Promise<string | ImageMetadata | undefined | null> => {
  if (typeof imagePath !== 'string' || !imagePath.startsWith('~/assets/images')) return imagePath;

  const loader = localImages[imagePath.replace('~/', '/src/')];
  if (!loader) throw new Error(`Image not found: ${imagePath}`);
  return (await loader()).default;
};

/** Shapes of the picture beside a text block; spread them into its `image` prop. */
export const LANDSCAPE = { width: 600, height: 400 };
export const PORTRAIT = { width: 600, height: 800, style: 'max-width:26rem' };

const OG_WIDTH = 1200;
const OG_HEIGHT = 626;

/**
 * Adapt OpenGraph images to absolute, optimized URLs.
 * Used by Metadata.astro to produce social-card-ready URLs.
 */
export const adaptOpenGraphImages = async (
  openGraph: MetaDataOpenGraph,
  astroSite: URL | undefined
): Promise<MetaDataOpenGraph> => {
  if (!openGraph.images?.length) return openGraph;

  const adaptedImages = await Promise.all(
    openGraph.images.map(async (image) => {
      if (!image.url) return { url: '' };

      const resolved = await findImage(image.url);
      if (!resolved) return { url: '' };

      // Generate an optimized JPG via Astro's image service (Sharp by default).
      const optimized = await getImage({
        src: resolved,
        width: OG_WIDTH,
        height: OG_HEIGHT,
        format: 'jpg',
      });

      return {
        url: String(new URL(optimized.src, astroSite)),
        width: Number(optimized.attributes.width) || OG_WIDTH,
        height: Number(optimized.attributes.height) || OG_HEIGHT,
      };
    })
  );

  return { ...openGraph, images: adaptedImages };
};
