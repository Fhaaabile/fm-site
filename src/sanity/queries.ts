// Requêtes GROQ du site. Elles rendent des textes déjà résolus dans la langue demandée ($locale, repli sur le français)
// et des formes proches des props des composants : les pages n'ont plus qu'à brancher.
// `npm run typegen` en tire les types TypeScript (sanity.types.ts).
import { defineQuery } from 'groq';

/** Texte bilingue → texte de la langue demandée, ou le français. Écrit avec `select` plutôt qu'un accès
 * par paramètre, pour que la génération de types sache qu'il en sort une chaîne. Une langue de plus = une ligne ici. */
const t = (field: string) => `select($locale == "en" => coalesce(${field}.en, ${field}.fr), ${field}.fr)`;
/** Liste de textes bilingues → liste de chaînes. */
const tList = (field: string) => `${field}[]{ "v": ${t('@')} }.v`;
const image = (field: string) => `${field}{ "src": asset->url, "alt": ${t('alt')}, "lqip": asset->metadata.lqip, "hotspot": hotspot, "crop": crop }`;
const category = `{ "label": ${t('title')}, swatch, "slug": slug.current, family, order }`;
const head = (field: string) => `${field}{ "label": ${t('label')}, "title": ${t('title')}, "description": ${t('description')} }`;
const card = `{
  "title": ${t('title')},
  "summary": ${t('summary')},
  "slug": slug.current,
  "href": "/projets/" + slug.current,
  client,
  "clientLogo": clientLogo.asset->url,
  year,
  featured,
  "intro": ${t('intro')},
  "skills": ${tList('skills')},
  "cover": ${image('cover')},
  coverRatio,
  "categories": categories[]->${category}
}`;

export const settingsQuery = defineQuery(`*[_id == "settings"][0]{
  name,
  "role": ${t('role')},
  "avatar": ${image('avatar')},
  "disciplines": ${tList('disciplines')},
  city,
  timeZone,
  email,
  socials[]{ network, "href": url },
  "cta": cta{ "label": ${t('label')}, href },
  bookingUrl,
  "projectsHeader": ${head('projectsHeader')},
  "projectsContact": projectsContact{ "label": ${t('label')}, "title": ${t('title')}, "note": ${t('note')} },
  "clients": clients[]{ name, "logo": logo.asset->url },
  "menus": {
    "services": *[_type == "service"] | order(order asc){ "title": ${t('title')}, "summary": ${t('summary')}, menuIcon },
    "offers": *[_id == "home"][0].offers[]{ "title": ${t('title')}, "description": ${t('description')} },
    "projects": coalesce(*[_id == "home"][0].featuredProjects[]->${card}, *[_type == "project" && featured == true] | order(order asc, year desc) ${card})[0...3],
    "projectCount": count(*[_type == "project" && defined(slug.current)]),
    "firstYear": *[_type == "project" && defined(year)] | order(year asc)[0].year,
    "lab": *[_type == "lab"] | order(order asc)[0...3]{ "title": ${t('title')}, "kind": ${t('kind')}, year, url, "cover": ${image('media.image')} }
  },
  "availability": { "status": availabilityStatus, "label": ${t('availabilityLabel')}, "detail": ${t('availabilityDetail')} },
  "footer": { "description": ${t('footerDescription')}, "columns": footerColumns[]{ "title": ${t('title')}, "links": links[]{ "label": ${t('label')}, href } } },
  "seo": seo{ "title": ${t('title')}, "description": ${t('description')}, "image": image.asset->url, noIndex }
}`);

export const homeQuery = defineQuery(`*[_id == "home"][0]{
  "eyebrow": ${t('heroEyebrow')},
  "title": ${t('heroTitle')},
  "words": ${tList('heroWords')},
  "intro": ${t('heroIntro')},
  "heroMedia": ${image('heroMedia')},
  "heroCaption": ${t('heroCaption')},
  "statement": statement[]{ _type, _key, "text": ${t('text')}, tone, "image": ${image('image')}, shape, rotate },
  "servicesHeader": ${head('servicesHeader')},
  "services": *[_type == "service"] | order(order asc){ "title": ${t('title')}, "description": ${t('description')}, "details": ${tList('details')}, icon, "preview": ${image('preview')} },
  "features": features[]{ "eyebrow": ${t('eyebrow')}, "title": ${t('title')}, "description": ${t('description')}, illustration },
  "steps": steps[]{ "title": ${t('title')}, "text": ${t('text')}, "tags": ${tList('tags')}, scene },
  "offersHeader": ${head('offersHeader')},
  "offers": offers[]{ "eyebrow": ${t('eyebrow')}, "title": ${t('title')}, "description": ${t('description')}, "deliverables": ${tList('deliverables')}, tone },
  "projectsHeader": ${head('projectsHeader')},
  "projects": coalesce(featuredProjects[]->${card}, *[_type == "project" && featured == true] | order(order asc, year desc) ${card}),
  "latest": *[_type == "project" && defined(slug.current)] | order(order asc, year desc)[0...3] ${card},
  "portfolio": portfolio[]{ "image": ${image('image')}, ratio },
  "skillRows": skillRows[]{ "items": items[]{ "label": ${t('label')}, tone } }.items,
  "labHeader": ${head('labHeader')},
  "lab": *[_type == "lab"] | order(order asc){ "title": ${t('title')}, "kind": ${t('kind')}, year, tone, url, "media": media{ kind, ratio, "image": ${image('image')}, "video": video{ "src": file.asset->url, "poster": poster.asset->url, "label": ${t('label')} } } },
  "labNotes": labNotes[]{ "eyebrow": ${t('eyebrow')}, "title": ${t('title')}, "description": ${t('description')}, tone, illustration, href },
  "convictionsHeader": ${head('convictionsHeader')},
  "manifesto": manifesto[]{ "title": ${t('title')}, "description": ${t('description')} },
  "about": {
    "label": ${t('aboutLabel')},
    "statement": ${t('aboutStatement')},
    "bio": ${t('aboutBio')},
    "tagline": ${t('aboutTagline')},
    "portrait": ${image('aboutPortrait')},
    "figures": aboutFigures[]{ value, "label": ${t('label')}, "description": ${t('description')}, "media": ${image('media')} },
    "clients": ${head('aboutClients')},
    "skillsHeader": ${head('skillsHeader')},
    "skills": ${tList('skills')},
    "toolsHeader": ${head('toolsHeader')},
    "tools": tools[]{ tool, "description": ${t('description')}, primary }
  },
  "testimonialsHeader": ${head('testimonialsHeader')},
  "testimonials": *[_type == "testimonial"] | order(order asc){ "quote": ${t('quote')}, name, "role": ${t('role')}, company, "avatar": avatar.asset->url },
  "assistantHeader": ${head('assistantHeader')},
  "contact": contact{ "label": ${t('label')}, "title": ${t('title')}, "note": ${t('note')}, "action": action{ "label": ${t('label')}, href } },
  "stickers": stickers[]{ _key, "label": ${t('label')}, "caption": ${t('caption')}, "image": ${image('image')}, shape, tone, icon, rotate, x, y }
}`);

export const projectsQuery = defineQuery(`{
  "projects": *[_type == "project" && defined(slug.current)] | order(order asc, year desc) ${card},
  "categories": *[_type == "category"] | order(order asc) ${category}
}`);

export const projectSlugsQuery = defineQuery(`*[_type == "project" && defined(slug.current)].slug.current`);

export const projectQuery = defineQuery(`*[_type == "project" && slug.current == $slug][0]{
  ...${card},
  "intro": ${t('intro')},
  "role": ${t('role')},
  "skills": ${tList('skills')},
  tools,
  "meta": meta[]{ "label": ${t('label')}, "value": ${t('value')} },
  "heroCover": coalesce(heroCover.asset->url, cover.asset->url),
  "thumbnail": ${image('thumbnail')},
  "liveLink": liveLink{ "label": ${t('label')}, href },
  "figures": figures[]{ value, "label": ${t('label')}, "description": ${t('description')}, "media": ${image('media')} },
  "chapters": chapters[]{
    "id": _key,
    "label": ${t('label')},
    "title": ${t('title')},
    "body": ${t('body')},
    "media": media[]{ kind, ratio, framed, scrollZoom, "caption": ${t('caption')}, "image": ${image('image')}, "video": video{ "src": file.asset->url, "poster": poster.asset->url, "label": ${t('label')} } },
    "figures": figures[]{ value, "label": ${t('label')}, "description": ${t('description')} },
    "chart": chart{ "title": ${t('title')}, unit, "points": points[]{ "label": ${t('label')}, value } }
  },
  "testimonial": testimonial->{ "quote": ${t('quote')}, name, "role": ${t('role')}, company, "avatar": avatar.asset->url },
  "seo": seo{ "title": ${t('title')}, "description": ${t('description')}, "image": image.asset->url, noIndex },
  "pagination": {
    "previous": *[_type == "project" && defined(slug.current) && ((^.order != null && order < ^.order) || (^.order == null && year > ^.year))] | order(order desc, year asc)[0]${card},
    "next": *[_type == "project" && defined(slug.current) && ((^.order != null && order > ^.order) || (^.order == null && year < ^.year))] | order(order asc, year desc)[0]${card}
  }
}`);
