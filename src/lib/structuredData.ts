/**
 * Structured data (schema.org) about Finly and Finpath GmbH, built only from the content files.
 * Never add facts here that are not on the website (ratings, reviews, customer numbers).
 * Check changes with https://search.google.com/test/rich-results after deploying.
 */
import { features } from "@/content/features";
import { pricing } from "@/content/home";
import { company } from "@/content/site";
import { ogImage, site } from "./site";

const context = "https://schema.org";

/** Absolute URL on the production domain. */
const absolute = (path: string) => new URL(path, site.url).toString();

/**
 * Finpath GmbH has one id on every site (also on finpath.ch, which describes it in full),
 * so search engines know Finly and finpath.ch belong to the same company.
 */
export const organizationId = "https://finpath.ch/#organization";
const websiteId = `${site.url}/#website`;
const softwareId = `${site.url}/#software`;

const [postalCode, ...locality] = company.city.split(" ");

/** Finpath GmbH, the operator of Finly: name, address and contact from the imprint. */
export function organization() {
  return {
    "@type": "FinancialService",
    "@id": organizationId,
    name: company.legalName,
    alternateName: "Finpath",
    url: "https://finpath.ch/",
    logo: "https://finpath.ch/images/brand/logo-purple.png",
    email: company.email,
    telephone: company.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: company.street,
      postalCode,
      addressLocality: locality.join(" "),
      addressRegion: "ZH",
      addressCountry: "CH",
    },
    identifier: [{ "@type": "PropertyValue", name: "UID", value: company.uid }],
    sameAs: [company.linkedin, company.instagram],
  };
}

/** The Finly website, published by Finpath GmbH. */
export function website() {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    name: site.name,
    url: absolute("/"),
    inLanguage: "de-CH",
    publisher: { "@id": organizationId },
  };
}

/** Organization and website together, for the root layout (every page). */
export function siteGraph() {
  return { "@context": context, "@graph": [organization(), website()] };
}

/**
 * Finly as a product, with the licences from the pricing page (prices per adviser and month,
 * without VAT). No ratings: the website shows none.
 */
export function softwareGraph() {
  return {
    "@context": context,
    "@type": "SoftwareApplication",
    "@id": softwareId,
    name: site.name,
    description: site.description,
    url: absolute("/"),
    image: absolute(ogImage.url),
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    inLanguage: "de-CH",
    featureList: features.map((f) => f.title),
    publisher: { "@id": organizationId },
    offers: pricing.plans.map((plan) => ({
      "@type": "Offer",
      name: plan.name,
      description: plan.for,
      price: plan.price,
      priceCurrency: "CHF",
      url: absolute("/preise"),
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: plan.price,
        priceCurrency: "CHF",
        unitText: "pro Berater und Monat",
        valueAddedTaxIncluded: false,
      },
    })),
  };
}

/** Breadcrumb trail, e.g. Startseite › Funktionen › Bedarfsanalyse. */
export function breadcrumbGraph(items: { name: string; path: string }[]) {
  return {
    "@context": context,
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absolute(item.path),
    })),
  };
}
