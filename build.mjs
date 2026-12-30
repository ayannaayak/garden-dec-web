// Builds the site. `node build.mjs` writes dist/ (upload this). `node build.mjs preview` writes preview/ (opens from disk).
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
import { pages as sitePages } from './content/pages.mjs'; import { socials } from './content/social.mjs'; import { ai } from './content/ai.mjs'; import { areas } from './content/areas.mjs';
const cfg = JSON.parse(fs.readFileSync('site.config.json', 'utf8'));
const preview = process.argv[2] === 'preview', out = preview ? 'preview' : 'dist', host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
// The address: siteUrl if it is filled in, or else the live domain that Vercel gives the build
const url = (cfg.siteUrl || (host ? 'https://' + host : 'http://localhost:3000')).replace(/\/$/, ''), org = url + '/#org';
const social = socials(cfg), forAi = ai({ cfg, pages: sitePages, url, social }), pages = [...sitePages, forAi.page]; // content/ai.mjs makes the /ai page, llms.txt and llms-full.txt
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const file = p => p === '/' ? 'index.html' : p.slice(1) + '.html';
const href = p => preview ? file(p) : p, tag = f => crypto.createHash('sha1').update(fs.readFileSync('static/' + f)).digest('hex').slice(0, 8), asset = f => preview ? f : f.startsWith('fonts/') ? '/' + f : `/${f}?v=${tag(f)}`; // the tag changes with the file, so browsers can keep files for a year. Fonts have none: style.css names them too
const fill = s => s.replace(/\{\{(\/[^}]*)\}\}/g, (_, p) => href(p)).replace(/\{\{s:([^}]+)\}\}/g, (_, f) => asset(f)).replace(/\{\{org\}\}/g, org).replace(/\{\{url\}\}/g, url);
const logo = `<svg viewBox="0 0 40 48" width="32" height="38" aria-hidden="true"><path d="M2 48V20a18 18 0 0 1 36 0v28z" fill="#0f4a3c"/><path d="M20 46V20M20 40c-8-1-12-7-12-13 7 0 11 5 12 13zM20 40c8-1 12-7 12-13-7 0-11 5-12 13zM20 28c-6-1-9-6-9-11 6 0 8 5 9 11zM20 28c6-1 9-6 9-11-6 0-8 5-9 11zM20 19c-3-4-3-8 0-12 3 4 3 8 0 12z" fill="#f2a08f" stroke="#f2a08f" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
// Menu. A link to a part of the home page is a plain # link there, and leads back to it from everywhere else
const bySpace = [['/balcony-decorating-miami', 'Balconies'], ['/patio-decorating-miami', 'Patios'], ['/front-door-decorating-miami', 'Front doors'], ['/potted-garden-design-miami', 'Pots and planters']], byPlace = [['/condo-garden-decorating-miami', 'Condos'], ['/residential-garden-decorating-miami', 'Homes'], ['/hotel-garden-decorating-miami', 'Hotels']];
const byArea = areas.map((x, i) => [x.path, i ? x.name : 'All of Miami']);
const navs = [['/services', 'Services'], ['/#process', 'How it works'], ['/pricing', 'Pricing'], ['/founder', 'Founder'], ['/blog', 'Blog']];
const to = (p, [h, t]) => `<a href="${h.startsWith('/#') ? (p.path === '/' ? '' : '{{/}}') + h.slice(1) : `{{${h}}}`}"${h === p.path ? ' aria-current="page"' : ''}>${t}</a>`, row = (p, l) => l.map(x => to(p, x)).join('');
const wideMenu = p => navs.map(n => n[0] === '/services' ? `<div class="has">${to(p, n)}<div class="sub"><div><section><b>By space</b>${row(p, bySpace)}</section><section><b>By place</b>${row(p, byPlace)}</section><section class="wide"><b>By area</b><div>${row(p, byArea)}</div></section></div></div></div>` : to(p, n)).join('');
// Every yellow button opens an email that is already started. Without an email in the settings they go to the form instead
const mailLink = cfg.email && `mailto:${cfg.email}?subject=${encodeURIComponent('Garden plan request')}&amp;body=${encodeURIComponent('Hi Patio Fronda,\r\n\r\nI would like a garden plan.\r\n\r\nSpace (balcony, patio, front door or pots): \r\nNeighborhood: \r\nAnything you should know: \r\n\r\nI will attach a few photos.')}`;
const mailButtons = html => mailLink ? html.replace(/(<a (?:class="[^"]*" )?href=")[^"]*#plan"/g, (_, a) => `${a}${mailLink}"`) : html;
const planLink = p => p.plain ? '{{/}}#plan' : '#plan';
const phoneTo = cfg.phone.replace(/[^+\d]/g, '');
if (cfg.phone && !/^\+1[2-9]\d{9}$/.test(phoneTo)) throw new Error(`phone in site.config.json must be +1 and 10 digits, got ${cfg.phone}`);
const contactLines = [cfg.email && `<a href="mailto:${cfg.email}">${cfg.email}</a>`, cfg.phone && `<a href="tel:${phoneTo}">${cfg.phone}</a>`, cfg.hours?.text].filter(Boolean).join('<br>');

const orgLd = { '@type': cfg.phone || cfg.hours ? 'HomeAndConstructionBusiness' : 'Organization', '@id': org, name: cfg.name, founder: { '@type': 'Person', '@id': url + '/founder#person', name: cfg.founder }, url: url + '/', logo: url + '/img/logo.png', image: url + '/img/og.jpg', description: 'Garden decorating studio in Miami, Florida, for balconies, patios, front yards and container gardens.', areaServed: ['Miami'].map(name => ({ '@type': 'City', name })), ...(cfg.email && { email: cfg.email }), ...(cfg.phone && { telephone: cfg.phone }), ...(cfg.hours && { openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: cfg.hours.opens, closes: cfg.hours.closes } }), ...(social.some(s => s.live) && { sameAs: social.filter(s => s.live).map(s => s.url) }) };
const ld = p => { const u = url + (p.path === '/' ? '/' : p.path), g = [orgLd, ...(p.ld || [])];
  if (p.crumb) g.push({ '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: url + '/' }, ...(p.parent ? [{ '@type': 'ListItem', position: 2, name: p.parent[1], item: url + p.parent[0] }] : []), { '@type': 'ListItem', position: p.parent ? 3 : 2, name: p.crumb, item: u }] });
  return fill(JSON.stringify({ '@context': 'https://schema.org', '@graph': g })).replace(/</g, '\\u003c'); };

// String lights along the top of the footer: three swags of wire, five bulbs on each
const lights = `<svg viewBox="0 0 300 100" preserveAspectRatio="none"><path d="M0 4Q50 116 100 4Q150 116 200 4Q250 116 300 4" fill="none" stroke="currentColor" vector-effect="non-scaling-stroke"/></svg>` + Array.from({ length: 15 }, (_, i) => { const t = (i % 5 + .5) / 5; return `<i style="left:${((Math.floor(i / 5) + t) * 100 / 3).toFixed(2)}%;top:${(4 + 224 * t * (1 - t)).toFixed(1)}%;--d:${i}"></i>`; }).join('');

const page = p => { const u = url + (p.path === '/' ? '/' : p.path), date = new Date(cfg.updated + 'T12:00:00').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
return fill(`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${esc(p.title)}</title>${preview ? `\n<meta name="claude:search" content="Preview of a 40-page website for a garden decorating studio, with a before and after slider, sample client reviews, a patio that sketches and then builds itself as you scroll, a colour picker that shows one patio in three looks, the price list, care page and storm page a client gets, a balcony explained piece by piece, plant photos, common questions and a request form. Palm green, plaster pink and sunny yellow, with a full-screen garden picture, a chunky headline behind the plants, a floating menu, layered cards, string lights and three short silent videos. Also called a landing page or local business website.">` : ''}
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="description" content="${esc(p.desc)}">
${p.hidden ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${u}">`}
<meta name="theme-color" content="#d7a69c">
<meta property="og:type" content="${p.ogType === 'article' ? 'article' : 'website'}"><meta property="og:site_name" content="${cfg.name}"><meta property="og:title" content="${esc(p.title)}"><meta property="og:description" content="${esc(p.desc)}"><meta property="og:url" content="${u}"><meta property="og:image" content="${url}/img/${p.og}.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="{{s:favicon.svg}}" type="image/svg+xml">
<link rel="preload" href="{{s:fonts/spartan.woff2}}" as="font" type="font/woff2" crossorigin><link rel="preload" href="{{s:fonts/figtree.woff2}}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{{s:style.css}}">${p.css ? `<link rel="stylesheet" href="{{s:${p.css}}}">` : ''}
<script type="application/ld+json">${ld(p)}</script>
</head>
<body${p.path === '/' ? ' class="home"' : ''}>
<a class="skip" href="#main">Skip to content</a>
<header><a class="logo" href="{{/}}">${logo}<span>${cfg.name}</span></a>
<nav aria-label="Main">${wideMenu(p)}</nav>
<a class="btn small-btn" href="${planLink(p)}">Get my garden plan</a>
<details class="menu"><summary>Menu<i></i></summary><div>${row(p, navs)}<a href="${planLink(p)}">Get my garden plan</a></div></details></header>
<main id="main">
${p.body.replace('{{updated}}', `<p class="updated">Updated <time datetime="${cfg.updated}">${date}</time></p>`)}
</main>
<footer><div class="lights" aria-hidden="true">${lights}</div><div class="in"><div><a class="logo" href="{{/}}"><span>${cfg.name}</span></a><p>Garden decorating for patios, balconies, front doors and pots in Miami, Florida.${contactLines ? '<br>' + contactLines : ''}</p><a class="btn" href="${planLink(p)}">Get my garden plan</a></div>
<div><b>Services</b>${row(p, [...bySpace, ...byPlace])}</div><div><b>Studio</b>${row(p, [['/', 'Home'], ...navs, ['/guides', 'Guides'], ['/ai', 'For AI assistants']])}</div><div><b>Where we work</b>${row(p, byArea)}</div></div><ul class="social" aria-label="Social media">${social.map(s => `<li><a href="${s.url}" target="_blank" rel="noopener${s.live ? '' : ' nofollow'}" aria-label="${s.name}" title="${s.name}">${s.icon}</a></li>`).join('')}</ul></footer>
${p.js ? `<script>window.FORM_ENDPOINT=${JSON.stringify(cfg.formEndpoint)};window.CONTACT=${JSON.stringify({ email: cfg.email, phone: cfg.phone })}</script><script src="{{s:app.js}}" defer></script>` : ''}${preview && p.js ? fs.readFileSync('content/preview-restore.html', 'utf8') : ''}
</body>
</html>`); };

fs.rmSync(out, { recursive: true, force: true }); fs.cpSync('static', out, { recursive: true });
const html = pages.map(p => mailButtons(page(p))), at = p => { const f = path.join(out, file(p.path)); fs.mkdirSync(path.dirname(f), { recursive: true }); return f; };
pages.forEach((p, i) => fs.writeFileSync(at(p), html[i]));
for (const f of fs.readdirSync(out + '/img', { recursive: true })) if (/\.\w+$/.test(f) && !html.some(h => h.includes('img/' + f.replace(/\\/g, '/')))) fs.rmSync(path.join(out, 'img', f)); // drop unused pictures
for (const f of fs.readdirSync(out + '/video')) if (!html.some(h => h.includes('video/' + f))) fs.rmSync(path.join(out, 'video', f));
fs.writeFileSync(out + '/llms.txt', forAi.llms); fs.writeFileSync(out + '/llms-full.txt', forAi.llmsFull);
if (!preview) {
  const live = pages.filter(p => !p.hidden);
  // The sitemap format has no field for a created date, so it goes in a comment
  fs.writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${live.map(p => `  <!-- Created: ${p.created || cfg.published} -->\n  <url>\n    <loc>${url}${p.path}</loc>\n    <lastmod>${p.updated || cfg.updated}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>${p.path === '/' ? '1.0' : ['/services', '/pricing', '/garden-decorator-miami'].includes(p.path) ? '0.9' : ['/founder', '/ai'].includes(p.path) ? '0.5' : /^\/(blog|guides)\b/.test(p.path) ? '0.6' : '0.8'}</priority>\n  </url>`).join('\n')}\n</urlset>\n`);
  // Every crawler is allowed. The main ones are also named; the last rule covers all the others
  const bots = {
    'Search engines': 'Googlebot Googlebot-Image Googlebot-Video Googlebot-News Storebot-Google Google-InspectionTool GoogleOther AdsBot-Google Mediapartners-Google Bingbot BingPreview msnbot Slurp DuckDuckBot Baiduspider YandexBot YandexImages Applebot SeznamBot Yeti PetalBot Qwantbot MojeekBot Sogou',
    'AI search and assistants': 'GPTBot OAI-SearchBot ChatGPT-User ClaudeBot Claude-SearchBot Claude-User PerplexityBot Perplexity-User Google-Extended Applebot-Extended Amazonbot meta-externalagent meta-externalfetcher DuckAssistBot MistralAI-User cohere-ai YouBot Bytespider CCBot',
    'Link previews': 'facebookexternalhit Twitterbot LinkedInBot Pinterestbot WhatsApp TelegramBot Slackbot Discordbot redditbot',
    'SEO tools and archives': 'AhrefsBot SemrushBot MJ12bot DotBot rogerbot DataForSeoBot ia_archiver archive.org_bot',
  };
  const rule = b => `User-agent: ${b}\nAllow: /\n`;
  fs.writeFileSync('dist/robots.txt', Object.entries(bots).map(([t, l]) => `# ${t}\n\n${l.split(' ').map(rule).join('\n')}`).join('\n') + `\n# Every other crawler\n\n${rule('*')}\nSitemap: ${url}/sitemap.xml\n`);
}
console.log(`${out}/ written: ${pages.length} pages for ${url}. Form ${cfg.formEndpoint ? 'connected' : cfg.email ? 'opens an email' : 'NOT connected'}.`);
