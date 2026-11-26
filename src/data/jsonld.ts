import { branches, instagramHref, type Lang } from "../i18n/ui";

export function buildJsonLd(lang: Lang) {
  const description =
    lang === "uz"
      ? "Original motor moylari va moy almashtirish. Toshkentda 2 ta filial — Sergeli va Yashnobod."
      : "Оригинальные моторные масла и замена масла. 2 филиала в Ташкенте — Сергели и Яшнабад.";

  const openingHours = [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "08:00", closes: "20:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "08:00", closes: "19:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "08:00", closes: "20:00" },
  ];

  return {
    "@context": "https://schema.org",
    "@graph": branches.map((branch, index) => ({
      "@type": "AutoPartsStore",
      "@id": `https://arzonmoy.uz/#${branch.id}`,
      name: `ArzonMoy — ${branch.name[lang]}`,
      description,
      url: "https://arzonmoy.uz",
      telephone: branch.phone,
      priceRange: "$$",
      currenciesAccepted: "UZS",
      paymentAccepted: "Cash, Credit Card, Click, Payme",
      image: "https://arzonmoy.uz/images/og.jpg",
      sameAs: [instagramHref],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Toshkent",
        streetAddress: branch.address[lang],
        addressCountry: "UZ",
      },
      openingHoursSpecification: index === 0 ? [openingHours[0], openingHours[1]] : [openingHours[2]],
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: branch.rating,
        reviewCount: branch.reviews,
        bestRating: "5",
      },
    })),
  };
}
