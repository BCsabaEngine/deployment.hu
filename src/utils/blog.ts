import type { PaginateFunction } from 'astro';
import { getCollection, render } from 'astro:content';
import type { CollectionEntry } from 'astro:content';
import type { Post, Taxonomy } from '~/types';
import { APP_BLOG } from '~/config';
import { cleanSlug, trimSlash, BLOG_BASE, POST_PERMALINK_PATTERN, CATEGORY_BASE, TAG_BASE } from './permalinks';

const generatePermalink = ({
  id,
  slug,
  publishDate,
  category = '',
}: {
  id: string;
  slug: string;
  publishDate: Date;
  category: string | undefined;
}) => {
  const pad = (value: number, length = 2) => String(value).padStart(length, '0');

  return POST_PERMALINK_PATTERN.replace('%slug%', slug)
    .replace('%id%', id)
    .replace('%category%', category)
    .replace('%year%', pad(publishDate.getFullYear(), 4))
    .replace('%month%', pad(publishDate.getMonth() + 1))
    .replace('%day%', pad(publishDate.getDate()))
    .replace('%hour%', pad(publishDate.getHours()))
    .replace('%minute%', pad(publishDate.getMinutes()))
    .replace('%second%', pad(publishDate.getSeconds()))
    .split('/')
    .map((el) => trimSlash(el))
    .filter((el) => !!el)
    .join('/');
};

const toTaxonomy = (title: string): Taxonomy => ({ slug: cleanSlug(title), title });

const getNormalizedPost = async (post: CollectionEntry<'post'>): Promise<Post> => {
  const { id, data } = post;
  const { Content, remarkPluginFrontmatter } = await render(post);
  const { publishDate = new Date(), title, subtitle, excerpt, image, tags = [], author, metadata = {} } = data;

  const slug = cleanSlug(id);
  const category = data.category ? toTaxonomy(data.category) : undefined;

  return {
    id,
    slug,
    permalink: generatePermalink({ id, slug, publishDate, category: category?.slug }),
    publishDate,
    title,
    subtitle,
    excerpt,
    image,
    category,
    tags: tags.map(toTaxonomy),
    author,
    metadata,
    Content,
    readingTime: remarkPluginFrontmatter.readingTime,
  };
};

const load = async (): Promise<Array<Post>> => {
  const posts = await getCollection('post', ({ data }) => !data.draft);
  return (await Promise.all(posts.map(getNormalizedPost))).sort(
    (a, b) => b.publishDate.valueOf() - a.publishDate.valueOf()
  );
};

let _posts: Promise<Array<Post>> | undefined;

export const fetchPosts = (): Promise<Array<Post>> => (_posts ??= load());

export const findLatestPosts = async (count: number): Promise<Array<Post>> => (await fetchPosts()).slice(0, count);

export const getStaticPathsBlogList = async ({ paginate }: { paginate: PaginateFunction }) => {
  if (!APP_BLOG.isEnabled || !APP_BLOG.list.isEnabled) return [];
  return paginate(await fetchPosts(), {
    params: { blog: BLOG_BASE || undefined },
    pageSize: APP_BLOG.postsPerPage,
  });
};

export const getStaticPathsBlogPost = async () => {
  if (!APP_BLOG.isEnabled || !APP_BLOG.post.isEnabled) return [];
  return (await fetchPosts()).map((post) => ({
    params: {
      blog: post.permalink,
    },
    props: { post },
  }));
};

// one paginated list for each category or tag that has posts
const paginateByTaxonomy = async (
  paginate: PaginateFunction,
  param: 'category' | 'tag',
  base: string,
  taxonomiesOf: (post: Post) => Array<Taxonomy>
) => {
  const posts = await fetchPosts();
  const taxonomies = new Map(posts.flatMap(taxonomiesOf).map((taxonomy) => [taxonomy.slug, taxonomy]));

  return [...taxonomies.values()].flatMap((taxonomy) =>
    paginate(
      posts.filter((post) => taxonomiesOf(post).some(({ slug }) => slug === taxonomy.slug)),
      {
        params: { [param]: taxonomy.slug, blog: base || undefined },
        pageSize: APP_BLOG.postsPerPage,
        props: { taxonomy },
      }
    )
  );
};

export const getStaticPathsBlogCategory = async ({ paginate }: { paginate: PaginateFunction }) => {
  if (!APP_BLOG.isEnabled || !APP_BLOG.category.isEnabled) return [];
  return paginateByTaxonomy(paginate, 'category', CATEGORY_BASE, (post) => (post.category ? [post.category] : []));
};

export const getStaticPathsBlogTag = async ({ paginate }: { paginate: PaginateFunction }) => {
  if (!APP_BLOG.isEnabled || !APP_BLOG.tag.isEnabled) return [];
  return paginateByTaxonomy(paginate, 'tag', TAG_BASE, (post) => post.tags ?? []);
};

export const getRelatedPosts = async (originalPost: Post, maxResults: number): Promise<Array<Post>> => {
  const tagSlugs = new Set(originalPost.tags?.map((tag) => tag.slug));
  const scoreOf = ({ category, tags = [] }: Post) =>
    (category && category.slug === originalPost.category?.slug ? 5 : 0) +
    tags.filter((tag) => tagSlugs.has(tag.slug)).length;

  return (await fetchPosts())
    .filter((post) => post.slug !== originalPost.slug)
    .map((post) => ({ post, score: scoreOf(post) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, maxResults)
    .map(({ post }) => post);
};
