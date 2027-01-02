// The data for search engines and AI assistants (schema.org, JSON-LD), printed in the <head> of every page.
// It is read from the settings and from the pages themselves, so it follows when they change. Only put in what a visitor can also see:
// no reviews or ratings until the page shows real ones, and no street address, founding year or licence until they are known.
import fs from 'node:fs'; import { plants } from './plants.mjs';

const text = s => s.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
// 2026-12-30 becomes 2026-12-30T08:00:00-05:00, the morning of that day in Miami, in summer or winter time
const time = d => { const z = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', timeZoneName: 'longOffset' }).formatToParts(new Date(d + 'T12:00:00Z')).find(x => x.type === 'timeZoneName').value; return `${d}T08:00:00${z.replace('GMT', '')}`; };
// How long a video is, read from the file
const seconds = f => { const b = fs.readFileSync('static/video/' + f), i = b.indexOf('mvhd') + 4, long = b[i] === 1; return Math.round((long ? Number(b.readBigUInt64BE(i + 24)) : b.readUInt32BE(i + 16)) / b.readUInt32BE(i + (long ? 20 : 12))); };

// The same place on Wikipedia and Wikidata, each one checked. Downtown has none: Wikipedia's page is about a larger area that includes Brickell and Edgewater
const wiki = { '/garden-decorator-miami': ['Miami', 'Q8652'], '/garden-decorator-brickell': ['Brickell', 'Q4965976'], '/garden-decorator-edgewater': ['Edgewater_(Miami)', 'Q3047558'], '/garden-decorator-coconut-grove': ['Coconut_Grove', 'Q1018680'], '/garden-decorator-wynwood': ['Wynwood', 'Q8040258'], '/garden-decorator-little-havana': ['Little_Havana', 'Q665413'], '/garden-decorator-upper-eastside': ['Upper_Eastside', 'Q3552093'], '/garden-decorator-coral-way': ['Coral_Way', 'Q5169514'], '/garden-decorator-key-biscayne': ['Key_Biscayne,_Florida', 'Q1650594'], '/garden-decorator-south-miami': ['South_Miami,_Florida', 'Q2154827'], '/garden-decorator-coral-gables': ['Coral_Gables,_Florida', 'Q427559'] };
const same = path => wiki[path] && { sameAs: [`https://en.wikipedia.org/wiki/${wiki[path][0]}`, `https://www.wikidata.org/wiki/${wiki[path][1]}`] };

// The videos with a play button. They go on every page that shows them. The moving shadows on the first screen are only decoration
const videos = [
  { file: 'evening-lights', still: 'courtyard', added: '2026-12-28', name: 'Evening lights in a walled courtyard', description: 'Silent 3D design render of a walled courtyard at dusk with string lights, lanterns, a teak table and two chairs.' },
  { file: 'garden-walk', still: 'walk', added: '2026-12-28', name: 'A slow walk past the pots', description: 'Silent 3D design render of a cream garden wall with a green bench, a small table set for tea and big potted plants.' }];

// asset gives the address of a file as the pages use it
export const schema = ({ cfg, pages, url, social, asset }) => {
const org = { '@id': url + '/#org' }, site = { '@id': url + '/#site' }, miami = { '@id': url + '/#miami' }, abs = f => url + '/' + asset(f).replace(/^\//, '');
// Names, prices and first lines of the two price cards on the pricing page
const tiers = [...pages.find(p => p.path === '/pricing').body.matchAll(/class="sheet tier[^"]*"><h2>(.*?)<\/h2><p class="sum">\$(\d+)<\/p><p>(.*?)<\/p>/g)];
if (tiers.length !== 2) throw new Error('content/schema.mjs could not read the two price cards on the pricing page');
const offers = tiers.map(([, name, price, line], i) => ({ '@type': 'Offer', '@id': `${url}/pricing#${['mid', 'full'][i]}`, name: text(name), description: `${text(line)} The price is for one space. Plants, pots and furniture are listed separately.`, url: url + '/pricing', price: +price, priceCurrency: 'USD', priceSpecification: { '@type': 'UnitPriceSpecification', price: +price, priceCurrency: 'USD', unitText: 'space' }, offeredBy: org }));
const offerRefs = offers.map(o => ({ '@id': o['@id'] }));

const city = { '@type': 'City', ...miami, name: 'Miami', containedInPlace: { '@type': 'State', name: 'Florida' }, ...same('/garden-decorator-miami') };
// The cities outside Miami where the studio works too
const nearby = (cfg.nearby || []).map(name => { const at = pages.find(x => x.place?.city && x.place.name === name)?.path; return { '@type': 'City', ...(at && { '@id': url + at + '#place' }), name, containedInPlace: { '@type': 'State', name: 'Florida' }, ...(at && same(at)) }; }), served = [miami, ...nearby];
const founder = { '@type': 'Person', '@id': url + '/founder#person', name: cfg.founder, jobTitle: 'Founder', description: `Founder of ${cfg.name}, a garden decorating studio in Miami.`, url: url + '/founder', worksFor: org };
const live = social.filter(s => s.live).map(s => s.url), contact = { ...(cfg.phone && { telephone: cfg.phone }), ...(cfg.email && { email: cfg.email }) };
const business = { '@type': cfg.phone || cfg.hours ? 'HomeAndConstructionBusiness' : 'Organization', ...org, name: cfg.name, url: url + '/',
  description: 'Garden decorating studio in Miami, Florida, for balconies, patios, front doors and potted gardens in condos, homes and hotels.',
  logo: { '@type': 'ImageObject', '@id': url + '/#logo', url: url + '/img/logo.png', contentUrl: url + '/img/logo.png', caption: cfg.name }, image: url + '/img/og.jpg', ...contact,
  // Without a street address in the settings, only the city is given
  address: { '@type': 'PostalAddress', ...(cfg.address && { streetAddress: cfg.address.split(',')[0] }), addressLocality: 'Miami', addressRegion: 'FL', addressCountry: 'US' }, areaServed: [city, ...nearby], founder: { '@id': founder['@id'] },
  ...((cfg.phone || cfg.hours) && { priceRange: `$${tiers[0][2]}-$${tiers[1][2]}`, currenciesAccepted: 'USD' }),
  ...(cfg.hours && { openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: cfg.hours.opens, closes: cfg.hours.closes } }),
  ...((cfg.phone || cfg.email) && { contactPoint: { '@type': 'ContactPoint', contactType: 'customer service', ...contact, areaServed: served } }),
  knowsAbout: ['Garden decorating', 'Balcony decorating', 'Patio decorating', 'Container gardening', 'Salt-tolerant plants', 'Shade plants', 'Pet-safe patio plants', 'Hurricane preparation for patios and balconies'],
  hasOfferCatalog: { '@id': url + '/pricing#catalog' }, ...(live.length && { sameAs: live }) };
// Named as well as linked, because Google wants the author's name inside the post itself
const studio = { '@type': business['@type'], ...org, name: cfg.name, url: url + '/' };
const website = { '@type': 'WebSite', ...site, url: url + '/', name: cfg.name, inLanguage: 'en', publisher: org };

// The main picture, if the page really shows it. Its description is the picture's own alt text
const picture = (p, u) => {
  const home = p.path === '/', n = home ? 'hero/back' : p.og, m = p.body.match(new RegExp(`<img src="\\{\\{s:img/${n}-1600\\.webp\\}\\}"[^>]*?alt="([^"]+)"`));
  if (!m) return null;
  const f = home ? url + `/img/${p.og}.jpg` : abs(`img/${n}-1600.webp`); // the first screen is cut into three layers, so the share picture stands in for it
  return { '@type': 'ImageObject', '@id': u + '#image', url: f, contentUrl: f, caption: text(m[1]), creator: org, creditText: cfg.name };
};
const itemList = (id, name, l) => ({ '@type': 'ItemList', '@id': id, name, numberOfItems: l.length, itemListElement: l.map((x, i) => ({ '@type': 'ListItem', position: i + 1, ...x })) });

const graph = p => {
  if (p.hidden) return [business, founder, website];
  const u = url + p.path, id = { '@id': u + '#page' }, image = picture(p, u), shot = image && { '@id': image['@id'] }, dates = { datePublished: time(p.created || cfg.published), dateModified: time(p.updated || cfg.updated) };
  const place = p.place && p.path !== '/garden-decorator-miami' && { '@type': p.place.city ? 'City' : 'Place', '@id': u + '#place', name: p.place.name, containedInPlace: p.place.city ? { '@type': 'State', name: 'Florida' } : miami, ...same(p.path) };
  // What the page says about itself in p.ld, completed with what every page of that kind has
  const main = (p.ld || []).map(x => {
    if (x['@type'] === 'Service') return { ...x, '@id': u + '#service', serviceType: 'Garden decorating', url: u, ...(shot && { image: shot }), provider: org, areaServed: place ? { '@id': place['@id'] } : served, ...(/class="sheet tier/.test(p.body) && { offers: offerRefs }), ...(p.path === '/pricing' && { hasOfferCatalog: business.hasOfferCatalog }) };
    if (/^(BlogPosting|Article)$/.test(x['@type'])) return { ...x, '@id': u + '#article', url: u, inLanguage: 'en', ...(shot && { image: [shot, `${url}/img/${p.og}.jpg`, abs(`img/${p.og}-phone.webp`)] }), ...dates, isPartOf: { '@id': url + (p.parent[0] === '/blog' ? '/blog#blog' : p.parent[0] + '#page') }, author: studio, publisher: studio, mainEntityOfPage: id };
    if (x['@type'] === 'Blog') return { ...x, '@id': u + '#blog', url: u, inLanguage: 'en', publisher: org, blogPost: x.blogPost.map(b => ({ '@type': 'BlogPosting', '@id': url + b.path + '#article', headline: b.h1, url: url + b.path, datePublished: time(b.created) })) };
    if (x['@type'] === 'ItemList') return itemList(u + '#list', x.name, x.items.map(([path, name]) => ({ name, url: url + path })));
    return x;
  });
  if (p.path === '/pricing') main.push({ '@type': 'OfferCatalog', ...business.hasOfferCatalog, name: 'Garden decorating prices', url: u, numberOfItems: offers.length, itemListElement: offerRefs });
  if (p.path === '/garden-decorator-miami') main.push(itemList(u + '#areas', 'Areas served in and around Miami', pages.filter(x => x.place && x !== p).map(x => ({ name: x.place.name, url: url + x.path }))));
  if (p.path === '/ai') main.push(itemList(u + '#plants', 'Plants it works with', plants.map(x => ({ item: { '@type': 'Taxon', name: x.latin, alternateName: x.name } }))));
  const extra = [];
  // Questions and answers, read from the page
  const asked = p.faq || [...p.body.matchAll(/<summary><h3>([\s\S]*?)<\/h3><\/summary><p>([\s\S]*?)<\/p>/g)].map(m => [m[1], m[2]]);
  if (asked.length) extra.push({ '@type': 'FAQPage', '@id': u + '#faq', url: u, isPartOf: id, mainEntity: asked.map(([q, a]) => ({ '@type': 'Question', name: text(q), acceptedAnswer: { '@type': 'Answer', text: text(a) } })) });
  for (const v of videos) if (p.body.includes(`video/${v.file}.mp4`)) extra.push({ '@type': 'VideoObject', '@id': `${url}/#video-${v.file}`, name: v.name, description: v.description, thumbnailUrl: `${url}/img/${v.still}.jpg`, uploadDate: time(v.added), duration: `PT${seconds(v.file + '.mp4')}S`, contentUrl: abs(`video/${v.file}.mp4`), creator: org });
  const crumbs = p.crumb && { '@type': 'BreadcrumbList', '@id': u + '#breadcrumb', itemListElement: [['/', 'Home'], ...(p.parent ? [p.parent] : []), [p.path, p.crumb]].map(([path, name], i) => ({ '@type': 'ListItem', position: i + 1, name, item: url + path })) };
  const article = main[0]?.datePublished, subject = p.pageType === 'ProfilePage' ? { '@id': founder['@id'] } : main[0] ? { '@id': main[0]['@id'] } : p.path === '/ai' || p.path === '/' ? org : null;
  const page = { '@type': p.pageType || 'WebPage', ...id, url: u, name: p.title, description: p.desc, inLanguage: 'en', isPartOf: site, ...(!article && { about: place ? { '@id': place['@id'] } : org }), ...(subject && { mainEntity: subject }),
    ...(shot && { primaryImageOfPage: shot }), ...(crumbs && { breadcrumb: { '@id': crumbs['@id'] } }), ...(p.pageType === 'ProfilePage' && { dateCreated: dates.datePublished }), ...dates };
  return [business, founder, website, page, crumbs, image, place, ...main, ...(JSON.stringify(main).includes('/pricing#mid') ? offers : []), ...extra].filter(Boolean);
};

// The home page shows the services, prices, neighborhoods, posts and guides too, so it carries the same data as their own pages,
// under the same ids, and its WebSite lists every page
const homeGraph = home => {
  const nodes = graph(home), from = (test, type) => pages.filter(x => x !== home && !x.hidden && test(x)).flatMap(x => graph(x).filter(n => n['@type'] === type));
  const at = path => x => x.path === path, page = nodes.find(n => n['@id'] === url + '/#page'), site = nodes.findIndex(n => n['@type'] === 'WebSite');
  const shown = u => home.body.includes(`{{${u.slice(url.length)}}}`); // only the posts and guides that the home page links to
  const added = [...from(x => x.parent?.[0] === '/services', 'Service').map(({ image, ...x }) => x), ...from(at('/pricing'), 'OfferCatalog'), ...from(at('/pricing'), 'Offer'),
    ...from(x => x.place, 'Place'), ...from(at('/services'), 'ItemList'), ...from(at('/garden-decorator-miami'), 'ItemList'), itemList(url + '/#guides', 'Garden guides', pages.filter(x => x.parent?.[0] === '/guides' && shown(url + x.path)).map(x => ({ name: x.crumb, url: url + x.path }))),
    ...from(at('/blog'), 'Blog').map(b => ({ ...b, blogPost: b.blogPost.filter(x => shown(x.url)) }))];
  nodes[site] = { ...nodes[site], hasPart: pages.filter(x => !x.hidden).map(x => ({ '@id': url + x.path + '#page' })) };
  page.mentions = added.filter(n => n['@type'] !== 'Offer').map(n => ({ '@id': n['@id'] }));
  return [...nodes, ...added];
};

// One list per kind of data, so each gets its own block in the <head>. Prices go together
return p => {
  const groups = new Map();
  for (const n of p.path === '/' ? homeGraph(p) : graph(p)) { const k = n['@type'] === 'Offer' ? 'OfferCatalog' : n['@type']; groups.set(k, [...(groups.get(k) || []), n]); }
  return [...groups.values()];
};
};
