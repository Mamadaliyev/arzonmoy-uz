import { branches, instagramHref, phone, ui, type Lang } from "../i18n/ui";
import { branchPaths, DOMAIN, homePaths, servicePaths, type Paths } from "./routes";
import { servicePages, type ServicePage } from "./services";

const ORG_ID = `${DOMAIN}/#organization`;
const WEBSITE_ID = `${DOMAIN}/#website`;
const IMAGE = `${DOMAIN}/images/og.jpg`;
const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

type Branch = (typeof branches)[number];
interface Meta {
  title: string;
  description: string;
}

const cityName = (lang: Lang) => (lang === "uz" ? "Toshkent" : "Ташкент");
const hours = (dayOfWeek: string | string[], opens: string, closes: string) => ({
  "@type": "OpeningHoursSpecification",
  dayOfWeek,
  opens,
  closes,
});

const openingHours: Record<Branch["id"], object[]> = {
  sergeli: [hours(WEEKDAYS, "08:00", "20:00"), hours("Sunday", "08:00", "19:00")],
  yashnobod: [hours([...WEEKDAYS, "Sunday"], "08:00", "20:00")],
};

const organization = {
  "@type": "Organization",
  "@id": ORG_ID,
  name: "ArzonMoy",
  url: `${DOMAIN}/`,
  logo: `${DOMAIN}/brand/arzonmoy-icon.png`,
  image: IMAGE,
  telephone: phone,
  sameAs: [instagramHref],
};

// Yandex reytingi bu yerga qo‘yilmaydi: Google boshqa saytdan olingan
// va biznesning o‘zi haqidagi aggregateRating’ni qabul qilmaydi.
const branchNode = (lang: Lang, branch: Branch) => ({
  "@type": ["AutoPartsStore", "AutoRepair"],
  "@id": `${DOMAIN}/#${branch.id}`,
  name: `ArzonMoy — ${branch.name[lang]}`,
  url: DOMAIN + branchPaths(branch.id)[lang],
  telephone: branch.phone,
  priceRange: "$$",
  currenciesAccepted: "UZS",
  paymentAccepted: "Cash, Credit Card, Click, Payme",
  image: IMAGE,
  parentOrganization: { "@id": ORG_ID },
  hasMap: branch.map,
  address: {
    "@type": "PostalAddress",
    addressLocality: cityName(lang),
    streetAddress: branch.address[lang],
    addressCountry: "UZ",
  },
  openingHoursSpecification: openingHours[branch.id],
});

const faqNode = (lang: Lang, url: string, items: readonly { q: string; a: string }[]) => ({
  "@type": "FAQPage",
  "@id": `${url}#faq`,
  inLanguage: lang,
  mainEntity: items.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
});

const baseNodes = (lang: Lang, paths: Paths, meta: Meta, aboutId: string) => [
  organization,
  {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${DOMAIN}/`,
    name: "ArzonMoy",
    inLanguage: ["uz", "ru"],
    publisher: { "@id": ORG_ID },
  },
  {
    "@type": "WebPage",
    "@id": `${DOMAIN}${paths[lang]}#webpage`,
    url: DOMAIN + paths[lang],
    name: meta.title,
    description: meta.description,
    inLanguage: lang,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": aboutId },
  },
];

const breadcrumb = (lang: Lang, paths: Paths, name: string) => ({
  "@type": "BreadcrumbList",
  "@id": `${DOMAIN}${paths[lang]}#breadcrumb`,
  itemListElement: [
    { "@type": "ListItem", position: 1, name: ui[lang].subpage.home, item: DOMAIN + homePaths[lang] },
    { "@type": "ListItem", position: 2, name, item: DOMAIN + paths[lang] },
  ],
});

const graph = (nodes: object[]) => ({ "@context": "https://schema.org", "@graph": nodes });

export function buildJsonLd(lang: Lang) {
  const t = ui[lang];
  return graph([
    ...baseNodes(lang, homePaths, t.meta, ORG_ID),
    ...branches.map((branch) => branchNode(lang, branch)),
    ...servicePages.map((service) => ({
      "@type": "Service",
      name: service[lang].name,
      url: DOMAIN + servicePaths(service)[lang],
      provider: { "@id": ORG_ID },
      areaServed: { "@type": "City", name: cityName(lang) },
    })),
    faqNode(lang, DOMAIN + homePaths[lang], t.faq.items),
  ]);
}

export function buildBranchJsonLd(lang: Lang, branch: Branch, meta: Meta) {
  const paths = branchPaths(branch.id);
  const node = branchNode(lang, branch);
  return graph([...baseNodes(lang, paths, meta, node["@id"]), breadcrumb(lang, paths, branch.name[lang]), node]);
}

export function buildServiceJsonLd(lang: Lang, service: ServicePage) {
  const s = service[lang];
  const paths = servicePaths(service);
  const url = DOMAIN + paths[lang];
  return graph([
    ...baseNodes(lang, paths, s, `${url}#service`),
    breadcrumb(lang, paths, s.name),
    {
      "@type": "Service",
      "@id": `${url}#service`,
      name: s.name,
      description: s.description,
      url,
      provider: { "@id": ORG_ID },
      areaServed: { "@type": "City", name: cityName(lang) },
    },
    faqNode(lang, url, s.faq),
  ]);
}
