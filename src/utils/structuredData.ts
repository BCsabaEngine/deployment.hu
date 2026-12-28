import { AUTHOR, COMPANY, SITE, SOCIALS } from '~/config';
import type { Post } from '~/types';
import { getCanonical, getPermalink } from '~/utils/permalinks';

const author = () => ({
  '@type': 'Person',
  name: AUTHOR.name,
  jobTitle: AUTHOR.jobTitle,
  url: getCanonical(getPermalink('/rolam')),
  sameAs: SOCIALS.map(({ href }) => href),
});

export const serviceJsonLd = (description: string) => ({
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: SITE.name,
  url: getCanonical(getPermalink('/')),
  description,
  email: COMPANY.email,
  telephone: COMPANY.phone,
  address: COMPANY.address,
  areaServed: 'HU',
  founder: author(),
});

export const blogPostingJsonLd = (post: Post, url: string, image?: string) => ({
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: post.title,
  description: post.excerpt,
  image: image && String(new URL(image, SITE.site)),
  datePublished: post.publishDate.toISOString(),
  mainEntityOfPage: url,
  author: author(),
});
