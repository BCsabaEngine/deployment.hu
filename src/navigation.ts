import { TAGLINE } from '~/config';
import { getPermalink, getBlogPermalink, getAsset } from '~/utils/permalinks';

export const headerData = {
  links: [
    { text: 'AI kerekasztal', href: getPermalink('/ai-kerekasztal') },
    { text: 'AI hibrid megoldások', href: getPermalink('/ai-hibrid-megoldasok') },
    { text: 'Tech-Lead bérlés', href: getPermalink('/tech-lead-berles') },
    { text: 'Platform-építés', href: getPermalink('/platform-epites') },
    { text: 'Rólam', href: getPermalink('/rolam') },
    { text: 'Blog', href: getBlogPermalink() },
  ],
  actions: [{ text: 'Kapcsolat', href: getPermalink('/kapcsolat'), variant: 'primary' as const }],
};

export const footerData = {
  tagline: TAGLINE,
  pageLinks: headerData.links,
  secondaryLinks: [
    { text: 'ÁSZF', href: getPermalink('/aszf') },
    { text: 'Adatvédelem', href: getPermalink('/adatvedelem') },
    { text: 'RSS', href: getAsset('/rss.xml') },
  ],
  projectLinks: [
    { text: 'chronocopy', href: 'https://chronocopy.github.io/' },
    { text: 'ripedeps', href: 'https://ripedeps.com/' },
    { text: 'SegmentController', href: 'https://segmentcontroller.com/' },
    { text: 'ThinkingHome', href: 'https://thinkinghome.hu/' },
    { text: 'svstate', href: 'https://github.com/BCsabaEngine/svstate' },
    { text: 'svelteesp32', href: 'https://github.com/BCsabaEngine/svelteesp32' },
    { text: 'pcb-tht-holder', href: 'https://segmentcontroller.github.io/pcb-tht-holder/' },
  ],
};
