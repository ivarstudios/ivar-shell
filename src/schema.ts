// One structured-data graph for the whole site. BaseLayout emits the organisation, the website,
// the founders and a WebPage node on every page; pages add their own nodes and refer to the
// organisation by @id instead of repeating it. Keep every value here visible somewhere on the site
// (footer, About, Contact), as Google requires.
import { localePath, type Locale } from './i18n';

type Node = Record<string, unknown>;

export const ids = (siteUrl: string) => ({
  org: `${siteUrl}/#organization`,
  website: `${siteUrl}/#website`,
  martin: `${siteUrl}/#martin-edstrom`,
  fredrik: `${siteUrl}/#fredrik-edstrom`,
});

export const ref = (id: string) => ({ '@id': id });

const DESCRIPTION: Record<Locale, string> = {
  en: 'IVAR Studios is an immersive production studio in Stockholm, Sweden, founded in 2016, run by Martin and Fredrik Edström. We do 3D scanning and photogrammetry, VR and WebXR experiences, 360° and fulldome films and museum installations for researchers, museums, agencies and VFX studios.',
  sv: 'IVAR Studios är en immersiv produktionsstudio i Stockholm, grundad 2016 och driven av Martin och Fredrik Edström. Vi gör 3D-skanning och fotogrammetri, VR- och WebXR-upplevelser, 360- och fulldomefilm samt museiinstallationer för forskare, museer, byråer och VFX-bolag.',
};

const KNOWS_ABOUT = [
  '3D scanning',
  'Photogrammetry',
  'LiDAR scanning',
  'Gaussian splatting',
  'Reality capture',
  'Virtual reality',
  'WebXR',
  '360-degree video',
  'Fulldome film',
  'Museum exhibitions',
  'Science communication',
];

const SAME_AS = [
  'https://www.linkedin.com/company/ivarstudios/',
  'https://www.youtube.com/@ivarstudio',
  'https://www.instagram.com/ivarstudios/',
  'https://www.facebook.com/ivarstudios',
  'https://vimeo.com/ivarstudios',
  'https://github.com/ivarstudios',
  'https://sketchfab.com/ivarstudios',
];

/** Service pages listed in the organisation's offer catalogue (path, English name, Swedish name). */
export const SERVICES = [
  { path: '/3d-scanning/', en: '3D scanning and photogrammetry', sv: '3D-skanning och fotogrammetri' },
  { path: '/immersive-production/', en: 'Immersive production', sv: 'Immersiv produktion' },
  { path: '/workshops/', en: 'Immersive storytelling workshops', sv: 'Workshops i immersivt berättande' },
];

export const serviceId = (siteUrl: string, path: string) => `${siteUrl}${path}#service`;

/** The nodes every page carries: organisation, website and founders. */
export function siteGraph(locale: Locale, siteUrl: string): Node[] {
  const id = ids(siteUrl);
  return [
    {
      '@type': ['Organization', 'LocalBusiness'],
      '@id': id.org,
      name: 'IVAR Studios',
      legalName: 'IVAR Studios AB',
      alternateName: ['IVAR', 'IVAR Studios AB'],
      url: `${siteUrl}/`,
      logo: { '@type': 'ImageObject', url: `${siteUrl}/images/site/logo-512.png`, width: 512, height: 512 },
      image: `${siteUrl}/images/site/og-default.jpg`,
      description: DESCRIPTION[locale],
      foundingDate: '2016',
      founder: [ref(id.martin), ref(id.fredrik)],
      taxID: '559059-5392',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Mäster Mikaels gata 2A',
        postalCode: '116 20',
        addressLocality: 'Stockholm',
        addressCountry: 'SE',
      },
      telephone: '+46733130569',
      email: 'hello@ivar.studio',
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'sales',
        telephone: '+46733130569',
        email: 'hello@ivar.studio',
        availableLanguage: ['English', 'Swedish'],
      },
      areaServed: [{ '@type': 'Country', name: 'Sweden' }, 'Worldwide'],
      knowsAbout: KNOWS_ABOUT,
      sameAs: SAME_AS,
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: locale === 'sv' ? 'Tjänster' : 'Services',
        itemListElement: SERVICES.map((s) => ({
          '@type': 'Offer',
          itemOffered: ref(serviceId(siteUrl, localePath(locale, s.path))),
        })),
      },
    },
    {
      '@type': 'WebSite',
      '@id': id.website,
      name: 'IVAR Studios',
      url: `${siteUrl}/`,
      inLanguage: ['en', 'sv'],
      publisher: ref(id.org),
    },
    {
      '@type': 'Person',
      '@id': id.martin,
      name: 'Martin Edström',
      jobTitle: locale === 'sv' ? 'Regissör och medgrundare' : 'Director and co-founder',
      worksFor: ref(id.org),
      knowsAbout: ['Photography', 'Photogrammetry', 'Virtual reality', 'Documentary film'],
      sameAs: ['https://edstrom.photo/'],
    },
    {
      '@type': 'Person',
      '@id': id.fredrik,
      name: 'Fredrik Edström',
      jobTitle: locale === 'sv' ? 'Producent och medgrundare' : 'Producer and co-founder',
      worksFor: ref(id.org),
      knowsAbout: ['Immersive production', 'Fulldome', 'Museum installations'],
    },
  ];
}

/** A Service node for a service or audience page. */
export function serviceNode(opts: {
  siteUrl: string;
  url: string;
  name: string;
  description: string;
  serviceType: string[];
  areaServed?: unknown;
}): Node {
  return {
    '@type': 'Service',
    '@id': `${opts.url}#service`,
    name: opts.name,
    description: opts.description,
    url: opts.url,
    serviceType: opts.serviceType,
    provider: ref(ids(opts.siteUrl).org),
    areaServed: opts.areaServed ?? [{ '@type': 'Country', name: 'Sweden' }, 'Worldwide'],
  };
}

/** A project page: the work itself (made by IVAR, with the partner as contributor) and its breadcrumbs. */
export function projectNodes(opts: {
  siteUrl: string;
  pageUrl: string;
  homeUrl: string;
  sectionUrl: string;
  sectionName: string;
  project: { title: string; partner?: string; year?: string; tags?: string[] };
  description: string;
  image: string;
}): Node[] {
  const { project } = opts;
  const partner = project.partner && project.partner !== 'IVAR Studios' ? project.partner : null;
  return [
    {
      '@type': 'CreativeWork',
      '@id': `${opts.pageUrl}#work`,
      name: project.title,
      description: opts.description,
      image: opts.image,
      url: opts.pageUrl,
      mainEntityOfPage: ref(`${opts.pageUrl}#webpage`),
      creator: ref(ids(opts.siteUrl).org),
      ...(partner && { contributor: { '@type': 'Organization', name: partner } }),
      ...(project.year && { dateCreated: project.year }),
      ...(project.tags?.length && { keywords: project.tags.join(', ') }),
    },
    breadcrumbNode(opts.pageUrl, [
      { name: 'IVAR Studios', url: opts.homeUrl },
      { name: opts.sectionName, url: opts.sectionUrl },
      { name: project.title, url: opts.pageUrl },
    ]),
  ];
}

/** Breadcrumbs: [{ name, url }] from the home page down to the current page. */
export function breadcrumbNode(pageUrl: string, items: { name: string; url: string }[]): Node {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${pageUrl}#breadcrumb`,
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
