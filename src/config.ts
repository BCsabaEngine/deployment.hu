import type { MetaData } from '~/types';

export interface SiteConfig {
  name: string;
  site?: string;
  base?: string;
  trailingSlash?: boolean;
  googleSiteVerificationId?: string;
}

export interface MetaDataConfig extends Omit<MetaData, 'title'> {
  title?: {
    default: string;
    template: string;
  };
}

export interface I18NConfig {
  language: string;
  textDirection: string;
}

export interface AppBlogConfig {
  postsPerPage: number;
  isRelatedPostsEnabled: boolean;
  relatedPostsCount: number;
  post: {
    robots: { index: boolean; follow: boolean };
  };
  list: {
    pathname: string;
    robots: { index: boolean; follow: boolean };
  };
  category: {
    pathname: string;
    robots: { index: boolean; follow: boolean };
  };
  tag: {
    pathname: string;
    robots: { index: boolean; follow: boolean };
  };
}

export interface UIConfig {
  theme: string;
}

export interface CompanyConfig {
  name: string;
  legalForm: string;
  address: string;
  taxNumber: string;
  email: string;
  phone: string;
}

export interface SocialLink {
  name: string;
  href: string;
  icon: string;
}

export interface AnalyticsConfig {
  vendors: {
    googleAnalytics: {
      id?: string;
    };
  };
}

export const SITE: SiteConfig = {
  name: 'deployment.hu',
  site: 'https://deployment.hu',
  base: '/',
  trailingSlash: true,
  googleSiteVerificationId: '',
};

export const I18N: I18NConfig = {
  language: 'hu',
  textDirection: 'ltr',
};

export const TAGLINE =
  'Egyedi, saját tulajdonú AI-megoldások, Tech-Lead bérlés és platform-építés – Balázs Csaba szabadúszó termékfejlesztő oldala.';

export const METADATA: MetaDataConfig = {
  title: {
    default: 'Balázs Csaba: AI-bevezetés, Tech-Lead és platform',
    template: '%s – deployment.hu',
  },
  description:
    'Egyedi AI-megoldások, Tech-Lead bérlés és platform-építés – Balázs Csaba szabadúszó termékfejlesztő oldala.',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    siteName: 'deployment.hu',
    locale: 'hu_HU',
    images: [{ url: '~/assets/images/default.png' }],
  },
};

export const APP_BLOG: AppBlogConfig = {
  postsPerPage: 6,
  isRelatedPostsEnabled: true,
  relatedPostsCount: 4,
  post: {
    robots: { index: true, follow: true },
  },
  list: {
    pathname: 'blog',
    robots: { index: true, follow: true },
  },
  category: {
    pathname: 'kategoria',
    robots: { index: true, follow: true },
  },
  tag: {
    pathname: 'cimke',
    robots: { index: false, follow: true },
  },
};

export const UI: UIConfig = {
  // Values: 'system' | 'light' | 'dark' | 'light:only' | 'dark:only'
  theme: 'system',
};

export const COMPANY: CompanyConfig = {
  name: 'Balázs Csaba e.v.',
  legalForm: 'Egyéni vállalkozó',
  address: '2120 Dunakeszi, Szent László utca 3.',
  taxNumber: '92251108-2-33',
  email: 'hello@deployment.hu',
  phone: '+36 70 773 4152',
};

export const AUTHOR = {
  name: 'Balázs Csaba',
  jobTitle: 'Szabadúszó termékfejlesztő',
};

export const SOCIALS: SocialLink[] = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/balazscsaba/', icon: 'tabler:brand-linkedin' },
  { name: 'Medium', href: 'https://medium.com/@balazs.csaba.diy', icon: 'tabler:brand-medium' },
  { name: 'GitHub', href: 'https://github.com/BCsabaEngine', icon: 'tabler:brand-github' },
];

export const getSocialUrl = (name: string) => SOCIALS.find((social) => social.name === name)?.href;

export const ANALYTICS: AnalyticsConfig = {
  vendors: {
    googleAnalytics: {
      id: undefined, // or 'G-XXXXXXXXXX'
    },
  },
};
