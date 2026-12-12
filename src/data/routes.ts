import { branches, languages, type Lang } from "../i18n/ui";
import { servicePages, type ServicePage } from "./services";

export const DOMAIN = "https://arzonmoy.uz";

/** Bitta sahifaning ikkala tildagi manzili — hreflang, til almashtirgich va sitemap uchun. */
export type Paths = Record<Lang, string>;

export const homePaths: Paths = { uz: languages.uz.href, ru: languages.ru.href };

export const branchPaths = (id: string): Paths => ({
  uz: `/filiallar/${id}/`,
  ru: `/ru/filialy/${id}/`,
});

export const servicePaths = (service: ServicePage): Paths => ({
  uz: `/xizmatlar/${service.uz.slug}/`,
  ru: `/ru/uslugi/${service.ru.slug}/`,
});

export const allPaths: Paths[] = [
  homePaths,
  ...servicePages.map(servicePaths),
  ...branches.map((branch) => branchPaths(branch.id)),
];
