import type { AstroComponentFactory } from 'astro/runtime/server/index.js';
import type { ImageMetadata } from 'astro';
import type { HTMLAttributes } from 'astro/types';

export interface Post {
  /** URL-friendly slug derived from the post name. */
  slug: string;
  /** Fully resolved permalink, computed from the configured pattern. */
  permalink: string;

  publishDate: Date;

  title: string;
  subtitle?: string;
  /** Optional summary of post content. */
  excerpt?: string;
  image?: ImageMetadata | string;

  category?: Taxonomy;
  tags?: Taxonomy[];
  author?: string;

  metadata?: MetaData;

  /** Rendered Astro component factory for the post body. */
  Content?: AstroComponentFactory;

  /** Estimated reading time in minutes. */
  readingTime?: number;
}

export interface Taxonomy {
  slug: string;
  title: string;
}

export interface MetaData {
  title?: string;
  ignoreTitleTemplate?: boolean;

  canonical?: string;

  robots?: MetaDataRobots;

  description?: string;

  openGraph?: MetaDataOpenGraph;
  twitter?: MetaDataTwitter;

  /** schema.org data, rendered as `application/ld+json` */
  jsonLd?: object;
}

export interface MetaDataRobots {
  index?: boolean;
  follow?: boolean;
}

export interface MetaDataImage {
  url: string;
  width?: number;
  height?: number;
}

export interface MetaDataOpenGraph {
  url?: string;
  siteName?: string;
  images?: Array<MetaDataImage>;
  locale?: string;
  type?: string;
}

export interface MetaDataTwitter {
  handle?: string;
  site?: string;
  cardType?: string;
}

export interface Image {
  src: string;
  alt?: string;
  width?: number;
  height?: number;
  widths?: number[];
  sizes?: string;
  style?: string;
}

export interface Item {
  title?: string;
  description?: string;
  icon?: string;
}

export interface Input {
  type: NonNullable<HTMLAttributes<'input'>['type']> | 'select';
  name: string;
  label?: string;
  autocomplete?: string;
  placeholder?: string;
  required?: boolean;
  maxlength?: number;
  options?: Array<{ value: string; label: string }>;
}

export interface Textarea {
  label: string;
  name: string;
  placeholder?: string;
  rows?: number;
  required?: boolean;
  maxlength?: number;
}

// COMPONENTS
export interface Link {
  text: string;
  href: string;
}

export interface CallToAction extends Omit<HTMLAttributes<'a'>, 'slot'> {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'link';
  text?: string;
  type?: 'button' | 'submit' | 'reset';
}

export interface Form {
  inputs: Array<Input>;
  textarea: Textarea;
  button: string;
  /** where the fields are POSTed; `email` is offered when that fails */
  endpoint: { url: string; email: string };
}

// WIDGETS
export interface Widget {
  id?: string;
  isTinted?: boolean;
}

export interface Hero {
  title: string;
  subtitle: string;
  image: Image;
}

export interface Features extends Widget {
  title: string;
  subtitle?: string;
  items: Array<Item>;
  /** centres the icon and the title of every card */
  isCentered?: boolean;
}

export interface Steps extends Widget {
  title: string;
  subtitle?: string;
  items: Array<Item>;
}

export interface StackGroup {
  title: string;
  items: Array<{ name: string; icon: string }>;
}

export interface TechStack extends Widget {
  title: string;
  subtitle?: string;
  groups: Array<StackGroup>;
}

export interface ImageBanner extends Widget {
  image: Image;
  caption?: string;
}

export interface Content extends Widget {
  image?: Image;
  items?: Array<Item>;
  isReversed?: boolean;
  alignTop?: boolean;
}

export interface Contact extends Form {
  title: string;
  subtitle: string;
  titleTag?: 'h1' | 'h2' | undefined;
}
