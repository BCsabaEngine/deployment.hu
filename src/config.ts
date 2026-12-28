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
  isEnabled: boolean;
  postsPerPage: number;
  isRelatedPostsEnabled: boolean;
  relatedPostsCount: number;
  post: {
    isEnabled: boolean;
    permalink: string;
    robots: { index: boolean; follow: boolean };
  };
  list: {
    isEnabled: boolean;
    pathname: string;
    robots: { index: boolean; follow: boolean };
  };
  category: {
    isEnabled: boolean;
    pathname: string;
    robots: { index: boolean; follow: boolean };
  };
  tag: {
    isEnabled: boolean;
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

export const METADATA: MetaDataConfig = {
  title: {
    default: 'deployment.hu – Tech-Lead bérlés, Platform-építés, AI megoldások',
    template: '%s – deployment.hu',
  },
  description:
    'Tech-Lead bérlés, platform-építés és egyedi AI-megoldások – Balázs Csaba szabadúszó termékfejlesztő oldala.',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    siteName: 'deployment.hu',
    locale: 'hu_HU',
    images: [{ url: '~/assets/images/default.png', width: 1200, height: 628 }],
  },
};

export const APP_BLOG: AppBlogConfig = {
  isEnabled: true,
  postsPerPage: 6,
  isRelatedPostsEnabled: true,
  relatedPostsCount: 4,
  post: {
    isEnabled: true,
    // Variables: %slug%, %year%, %month%, %day%, %hour%, %minute%, %second%, %category%
    permalink: '/blog/%slug%',
    robots: { index: true, follow: true },
  },
  list: {
    isEnabled: true,
    pathname: 'blog',
    robots: { index: true, follow: true },
  },
  category: {
    isEnabled: true,
    pathname: 'kategoria',
    robots: { index: true, follow: true },
  },
  tag: {
    isEnabled: true,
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
