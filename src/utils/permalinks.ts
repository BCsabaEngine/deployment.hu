import slugify from 'limax';

import { SITE, APP_BLOG } from '~/config';

const trimSlash = (s: string) => s.replace(/^\/+|\/+$/g, '');

const createPath = (...params: string[]) => {
  const paths = params
    .map((el) => trimSlash(el))
    .filter((el) => !!el)
    .join('/');
  return '/' + paths + (SITE.trailingSlash && paths ? '/' : '');
};

const BASE_PATHNAME = SITE.base || '/';

export const cleanSlug = (text = '') =>
  trimSlash(text)
    .split('/')
    .map((slug) => slugify(slug))
    .join('/');

export const BLOG_BASE = cleanSlug(APP_BLOG.list.pathname);
export const CATEGORY_BASE = cleanSlug(APP_BLOG.category.pathname);
export const TAG_BASE = cleanSlug(APP_BLOG.tag.pathname) || 'tag';

export const getCanonical = (path = ''): string => {
  const url = String(new URL(path, SITE.site));
  if (!SITE.trailingSlash && path && url.endsWith('/')) return url.slice(0, -1);
  if (SITE.trailingSlash && path && !url.endsWith('/')) return url + '/';

  return url;
};

/** External links and bare anchors are returned as they are; `type` puts the slug under the category or tag path. */
export const getPermalink = (slug = '', type?: 'category' | 'tag'): string => {
  if (/^(https?:\/\/|:\/\/|#|javascript:)/.test(slug)) return slug;

  const prefix = type === 'category' ? CATEGORY_BASE : type === 'tag' ? TAG_BASE : '';
  // the anchor of `/page#section` goes after the trailing slash
  const [path = '', anchor] = slug.split('#');
  return createPath(BASE_PATHNAME, createPath(prefix, path)) + (anchor ? `#${anchor}` : '');
};

export const getHomePermalink = (): string => getPermalink('/');

export const getBlogPermalink = (): string => getPermalink(BLOG_BASE);

export const getAsset = (path: string): string =>
  '/' +
  [BASE_PATHNAME, path]
    .map((el) => trimSlash(el))
    .filter((el) => !!el)
    .join('/');
