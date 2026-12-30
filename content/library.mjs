// Page templates for the area pages, the blog and the guides. The words are in areas.mjs and posts.mjs.
import { areas } from './areas.mjs'; import { posts } from './posts.mjs';
// The form on every page already uses these two ids.
for (const x of [...areas, ...posts]) x.body = x.body.replace(/<h2 id="(who|plan)"/g, '<h2 id="$1-notes"');
export const library = h => {
const { wide, link, top, faq, priceBand, strip, plan, services, CTA, founder } = h;
const day = d => new Date(d + 'T12:00:00Z').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
const [hub, ...places] = areas, blog = posts.filter(p => p.kind === 'Blog'), guides = posts.filter(p => p.kind === 'Guide');
const names = Object.fromEntries([...services.map(s => [s.path, s.name]), ...areas.map(x => [x.path, x === hub ? 'Garden decorator in Miami' : `Garden decorator in ${x.name}`]), ...posts.map(p => [p.path, p.h1]), ['/pricing', 'Prices'], ['/services', 'All services'], ['/founder', 'Meet the founder']]);
const list = (l, t) => `<div class="more"><h2>${t}</h2><ul>${l.map(p => `<li><a href="{{${p}}}">${names[p] || p}</a></li>`).join('')}</ul></div>`;
const plantBand = (ids, t) => ids?.length ? `<section class="band greens"><div class="in"><h2>${t}</h2>${strip(ids)}</div></section>` : '';
const faqLd = l => ({ '@type': 'FAQPage', mainEntity: l.map(([q, x]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: x.replace(/<[^>]+>/g, '') } })) });
const heads = b => [...b.matchAll(/<h2 id="([^"]+)">([\s\S]*?)<\/h2>/g)].map(m => [m[1], m[2]]);

const contents = b => `<aside class="toc" aria-label="On this page"><b>On this page</b>${heads(b).map(([i, t]) => `<a href="#${i}">${t}</a>`).join('')}</aside>`;
const areaPage = x => ({ path: x.path, js: true, created: '2026-12-30', title: x.title, desc: x.desc, og: x.img, crumb: x === hub ? 'Miami' : x.name, ...(x !== hub && { parent: [hub.path, 'Miami'] }),
ld: [{ '@type': 'Service', '@id': `{{url}}${x.path}#service`, name: names[x.path], serviceType: 'Garden decorating', description: x.desc, url: `{{url}}${x.path}`, provider: { '@id': '{{org}}' }, areaServed: x === hub ? { '@type': 'City', name: 'Miami' } : { '@type': 'Place', name: `${x.name}, Miami, Florida` } }, faqLd(x.faq)],
body: `${top({ img: wide(x.img, x.alt, { top: true }), trail: x === hub ? [] : [[hub.path, 'Miami']], h1: x.h1, lede: x.lede })}
<section class="band read"><div class="in">${contents(x.body)}<div class="prose">${x.body}</div></div></section>
${plantBand(x.plants, `Plants for ${x === hub ? 'Miami' : x.name}`)}
${priceBand(x === hub ? '' : 'rose')}
<section class="band"><div class="in split"><div>${list(x.related, 'What we do here')}${x.near ? `<div class="more"><h2>More Miami neighborhoods</h2><ul>${x.near.map(p => areas.find(y => y.path === p)).map(y => `<li><a href="{{${y.path}}}">Decorating in ${y.name === 'Upper Eastside' ? 'the ' : ''}${y.name}</a></li>`).join('')}</ul></div>` : ''}</div>${faq(x.faq)}</div></section>
${plan(x === hub ? 'Tell us about your space' : `Tell us about your place in ${x.name}`)}` });

const cards = l => `<ul class="posts">${l.map(p => `<li><a href="{{${p.path}}}"><img src="{{s:img/${p.img}-800.webp}}" width="800" height="533" alt="" loading="lazy" decoding="async"><h3>${p.h1}</h3><p>${p.lede}</p></a></li>`).join('')}</ul>`;
const postPage = p => { const up = p.kind === 'Guide' ? ['/guides', 'Guides'] : ['/blog', 'Blog'];
return { path: p.path, js: true, created: p.created, updated: p.updated, title: p.title, desc: p.desc, og: p.img, ogType: 'article', crumb: p.h1, parent: up,
ld: [{ '@type': p.kind === 'Blog' ? 'BlogPosting' : 'Article', headline: p.h1, description: p.desc, image: `{{url}}/img/${p.img}.jpg`, datePublished: p.created, dateModified: p.updated, author: { '@id': '{{org}}' }, publisher: { '@id': '{{org}}' }, mainEntityOfPage: `{{url}}${p.path}` }, ...(p.faq?.length ? [faqLd(p.faq)] : [])],
body: `<article><section class="band rose first blog"><div class="in"><p class="trail"><a href="{{/}}">Home</a><a href="{{${up[0]}}}">${up[1]}</a></p><h1>${p.h1}</h1><p class="big">${p.lede}</p><p class="by">Patio Fronda, founded by <a href="{{/founder}}">${founder}</a>. <time datetime="${p.updated}">${day(p.updated)}</time></p></div></section>
<section class="band read"><div class="in">${contents(p.body)}<div class="prose"><figure class="lead">${wide(p.img, p.alt, { sizes: '(max-width:960px) 100vw, 760px', top: true })}</figure>${p.body}${p.sources?.length ? `<h2 id="sources">Sources</h2><ul>${p.sources.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join('')}</ul>` : ''}</div></div></section></article>
${plantBand(p.plants, 'Plants in this ' + (p.kind === 'Guide' ? 'guide' : 'post'))}
<section class="band"><div class="in split">${list(p.related, 'Read next')}${p.faq?.length ? faq(p.faq) : ''}</div></section>
${plan('Want us to do it with you?')}` }; };

const index = (path, t, d, h1, lede, l, extra) => ({ path, js: true, created: '2026-12-30', title: t, desc: d, og: l[0].img, crumb: path === '/blog' ? 'Blog' : 'Guides', plain: true,
ld: [{ '@type': path === '/blog' ? 'Blog' : 'CollectionPage', name: h1, url: '{{url}}' + path, publisher: { '@id': '{{org}}' }, [path === '/blog' ? 'blogPost' : 'hasPart']: l.map(p => ({ '@type': path === '/blog' ? 'BlogPosting' : 'Article', headline: p.h1, url: '{{url}}' + p.path, datePublished: p.created })) }],
body: `<section class="band rose first blog"><div class="in"><p class="trail"><a href="{{/}}">Home</a></p><h1>${h1}</h1><p class="big">${lede}</p></div></section><section class="band"><div class="in"><h2>${extra[0]}</h2>${cards(l)}</div></section>
<section class="band leaf"><div class="in"><h2>${extra[1]}</h2>${cards(extra[2])}<p class="after">${link(extra[3], extra[4])}</p></div></section>` });

return { areas, pages: [...areas.map(areaPage),
index('/blog', 'Garden Decorating Blog | Patio Fronda', 'Short, practical posts about decorating balconies, patios, front doors and pots in Miami, with plants, prices and storm tips.', 'The garden blog', 'Short answers for balconies, patios and front doors in Miami.', blog, ['All posts', 'Longer guides', guides.slice(0, 3), '/guides', 'See all guides']),
index('/guides', 'Miami Garden Decorating Guides | Patio Fronda', 'Step by step guides to decorating a balcony, patio, front door or hotel deck in Miami, from the first photo to storm season.', 'Garden guides', 'Start here when you want the whole job, step by step.', guides, ['All guides', 'From the blog', blog.slice(0, 3), '/blog', 'See all posts']),
...posts.map(postPage)] };
};
