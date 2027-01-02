// Page templates for the area pages, the blog and the guides. The words are in areas.mjs and posts.mjs.
import { areas } from './areas.mjs'; import { posts, niches, back } from './posts.mjs'; import { voice } from './reviews.mjs'; import { depth } from './depth.mjs';
// The form on every page already uses these two ids.
for (const x of [...areas, ...posts, ...niches]) x.body = x.body.replace(/<h2 id="(who|plan)"/g, '<h2 id="$1-notes"');
export const library = h => {
const { wide, link, top, faq, priceBand, strip, plan, services, CTA, founder, serves } = h;
const day = d => new Date(d + 'T12:00:00Z').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
const [hub, ...places] = areas, blog = posts.filter(p => p.kind === 'Blog'), guides = posts.filter(p => p.kind === 'Guide'), asks = posts.filter(p => p.kind === 'Question');
const names = Object.fromEntries([...services.map(s => [s.path, s.name]), ...areas.map(x => [x.path, x === hub ? 'Garden decorator in Miami' : `Garden decorator in ${x.name}`]), ...[...posts, ...niches].map(p => [p.path, p.h1]), ['/pricing', 'Prices'], ['/services', 'All services'], ['/founder', 'Meet the founder']]);
const list = (l, t) => `<div class="more"><h2>${t}</h2><ul>${l.map(p => `<li><a href="{{${p}}}">${names[p] || p}</a></li>`).join('')}</ul></div>`;
const plantBand = (ids, t) => ids?.length ? `<section class="band greens"><div class="in"><h2>${t}</h2>${strip(ids)}</div></section>` : '';
const heads = b => [...b.matchAll(/<h2 id="([^"]+)">([\s\S]*?)<\/h2>/g)].map(m => [m[1], m[2]]);

const contents = b => `<aside class="toc" aria-label="On this page"><b>On this page</b>${heads(b).map(([i, t]) => `<a href="#${i}">${t}</a>`).join('')}</aside>`;
const areaPage = x => ({ path: x.path, js: true, created: '2026-12-30', title: x.title, desc: x.desc, og: x.img, crumb: x === hub ? 'Miami' : x.name, ...(x !== hub && { parent: [hub.path, 'Miami'] }),
place: { name: x.name, city: x.city }, ld: [{ '@type': 'Service', name: names[x.path], description: x.desc }],
body: `${top({ img: wide(x.img, x.alt, { top: true }), trail: x === hub ? [] : [[hub.path, 'Miami']], h1: x.h1, lede: x.lede })}
<section class="band read"><div class="in">${contents(x.body)}<div class="prose">${x.body}${voice(x.review)}</div></div></section>
${plantBand(x.plants, `Best plants for ${x === hub ? 'Miami' : x.name}`)}
${priceBand(x === hub ? '' : 'rose')}
<section class="band"><div class="in split"><div>${list(x.related, 'Services for this area')}${back(x.path).length ? list(back(x.path), 'Useful for this area') : ''}${x.near ? `<div class="more"><h2>Areas we serve nearby</h2><ul>${x.near.map(p => areas.find(y => y.path === p)).map(y => `<li><a href="{{${y.path}}}">Garden decorating in ${y.name === 'Upper Eastside' ? 'the ' : ''}${y.name}</a></li>`).join('')}</ul></div>` : ''}</div>${faq(x.faq)}</div></section>
${plan(x === hub ? 'Tell us about your space' : `Tell us about your place in ${x.name}`)}` });

const cards = l => `<ul class="posts">${l.map(p => `<li><a href="{{${p.path}}}"><img src="{{s:img/${p.img}-800.webp}}" width="800" height="533" alt="" loading="lazy" decoding="async"><h3>${p.h1}</h3><p>${p.lede}</p></a></li>`).join('')}</ul>`;
const sourceList = p => p.sources?.length ? `<h2 id="sources">Sources</h2><ul>${p.sources.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join('')}</ul>` : '';
const postPage = p => { const up = { Guide: ['/guides', 'Guides'], Question: ['/questions', 'Questions'], Blog: ['/blog', 'Blog'] }[p.kind];
return { path: p.path, js: true, created: p.created, updated: p.updated, title: p.title, desc: p.desc, og: p.img, ogType: 'article', crumb: p.h1, parent: up,
ld: [{ '@type': p.kind === 'Blog' ? 'BlogPosting' : 'Article', headline: p.h1, description: p.desc, ...(p.sources?.length && { citation: p.sources.map(([name, url]) => ({ '@type': 'CreativeWork', name, url })) }) }],
body: `<article><section class="band rose first blog"><div class="in"><p class="trail"><a href="{{/}}">Home</a><a href="{{${up[0]}}}">${up[1]}</a></p><h1>${p.h1}</h1><p class="big">${p.lede}</p><p class="by">Patio Fronda, founded by <a href="{{/founder}}">${founder}</a>. <time datetime="${p.updated}">${day(p.updated)}</time></p></div></section>
<section class="band read"><div class="in">${contents(p.body)}<div class="prose">${p.summary || ''}<figure class="lead">${wide(p.img, p.alt, { sizes: '(max-width:960px) 100vw, 760px', top: true })}</figure>${p.body}${sourceList(p)}</div></div></section></article>
${plantBand(p.plants, p.kind === 'Question' ? 'Plants to consider' : 'Plants in this ' + (p.kind === 'Guide' ? 'guide' : 'post'))}
<section class="band"><div class="in split">${list([...p.related, ...back(p.path, p.related)].slice(0, 8), 'Read next')}${p.faq?.length ? faq(p.faq) : ''}</div></section>
${plan('Want us to do it with you?')}` }; };

// Titles only: the full cards are on the page that these belong to
const titles = l => `<div class="more"><ul>${l.map(p => `<li><a href="{{${p.path}}}">${p.h1}</a></li>`).join('')}</ul></div>`;
const nichePage = x => ({ path: x.path, js: true, created: x.created, title: x.title, desc: x.desc, og: x.img, crumb: x.nav, parent: ['/services', 'Services'], ld: [{ '@type': 'Service', name: x.name, description: x.desc }],
body: `${top({ img: wide(x.img, x.alt, { top: true }), trail: [['/services', 'Services']], h1: x.h1, lede: x.lede })}
<section class="band read"><div class="in">${contents(x.body)}<div class="prose">${x.summary}${x.body}${voice(depth[x.path]?.review)}${sourceList(x)}</div></div></section>
${plantBand(x.plants, 'Plants we would look at first')}
${priceBand('rose')}
<section class="band"><div class="in split"><div>${serves(x)}${list([...x.related, ...back(x.path, x.related)], 'Related pages')}</div>${faq(x.faq)}</div></section>
${plan(x.ask)}` });
// The questions, grouped by what people are trying to settle
const groups = [['Prices and hiring', /cost-|hire-|gardener/], ['Rules and safety', /hoa|grill|pool/], ['Choosing plants', /palm|privacy|houseplants|flowers|not-to-buy|herbs/], ['Everyday problems', /./]];
const asked = () => { const left = [...asks]; return groups.map(([t, re]) => { const l = left.filter(p => re.test(p.path)); l.forEach(p => left.splice(left.indexOf(p), 1)); return `<section class="topic"><h2>${t}</h2><dl class="areas">${l.map(p => `<div><dt><a class="link" href="{{${p.path}}}">${p.h1}</a></dt><dd>${p.lede}</dd></div>`).join('')}</dl></section>`; }).join(''); };
const index = (path, t, d, h1, lede, l, extra) => ({ path, js: true, created: '2026-12-30', title: t, desc: d, og: l[0].img, crumb: path === '/blog' ? 'Blog' : 'Guides', plain: true,
pageType: 'CollectionPage', ld: [path === '/blog' ? { '@type': 'Blog', name: h1, description: d, blogPost: l } : { '@type': 'ItemList', name: h1, items: l.map(p => [p.path, p.h1]) }],
body: `<section class="band rose first blog"><div class="in"><p class="trail"><a href="{{/}}">Home</a></p><h1>${h1}</h1><p class="big">${lede}</p></div></section><section class="band"><div class="in"><h2>${extra[0]}</h2>${cards(l)}</div></section>
<section class="band leaf"><div class="in"><h2>${extra[1]}</h2>${titles(extra[2])}<p class="after">${link(extra[3], extra[4])}</p></div></section>` });

return { areas, pages: [...areas.map(areaPage),
index('/blog', 'Garden Decorating Blog | Patio Fronda', 'Short, practical posts about decorating balconies, patios, front doors and pots in Miami, with plants, prices and storm tips.', 'The garden blog', 'Short answers for balconies, patios and front doors in Miami.', blog, ['All posts', 'Longer guides', guides.slice(0, 3), '/guides', 'See all guides']),
index('/guides', 'Miami Garden Decorating Guides | Patio Fronda', 'Step by step guides to decorating a balcony, patio, front door or hotel deck in Miami, from the first photo to storm season.', 'Garden guides', 'Start here when you want the whole job, step by step.', guides, ['All guides', 'From the blog', blog.slice(0, 3), '/blog', 'See all posts']),
{ path: '/questions', js: true, created: '2026-12-30', title: 'Garden Decorating Questions, Answered for Miami | Patio Fronda', desc: 'Straight answers to what people ask before decorating a garden, patio or balcony in Miami: prices, hiring, rules, plants, pests and furniture.', og: 'home', crumb: 'Questions', plain: true, pageType: 'CollectionPage', ld: [{ '@type': 'ItemList', name: 'Garden decorating questions', items: asks.map(p => [p.path, p.h1]) }],
body: `<section class="band rose first blog"><div class="in"><p class="trail"><a href="{{/}}">Home</a></p><h1>Garden decorating questions</h1><p class="big">What people in Miami ask before they buy a pot, with sources you can check.</p></div></section><section class="band"><div class="in topics">${asked()}<p class="after">${link('/guides', 'Prefer step by step? See the guides')}</p></div></section>` },
...niches.map(nichePage), ...posts.map(postPage)] };
};
