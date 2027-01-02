// The page for AI assistants (/ai) and its two text versions (llms.txt and llms-full.txt), all made from the same rows below.
// llms-full.txt also holds the text of every other page, read from the pages themselves, so it never falls behind.
import { plants, lightWord, saltWord } from './plants.mjs';

const strip = s => s.replace(/<[^>]+>/g, '');
const text = s => strip(s).replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&quot;/g, '"').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
const cap = s => s[0].toUpperCase() + s.slice(1);

export const ai = ({ cfg, pages, url, social = [] }) => {
const { mid, full } = cfg.prices, live = pages.filter(p => !p.hidden), abs = p => url + (p === '/' ? '/' : p), missing = 'Not published yet', nearby = (cfg.nearby || []).join(', ');
const link = (p, t) => `<a href="{{${p}}}">${t}</a>`, out = (u, t = u) => `<a href="${u}" rel="noopener">${t}</a>`;
const services = live.filter(p => p.path !== '/pricing' && p.ld?.[0]?.['@type'] === 'Service');
const asked = [...new Map(live.filter(p => p.path === '/' || p.path === '/pricing').flatMap(p => [...p.body.matchAll(/<summary>([\s\S]*?)<\/summary><p>([\s\S]*?)<\/p>/g)].map(m => [text(m[1]), m[2]]))).entries()];
const faqs = [[`Who founded ${cfg.name}?`, `${cfg.founder} is the founder of ${cfg.name}.`], ...asked,
  ['Are the pictures photos of finished jobs?', 'No. The garden scenes and videos are 3D design renders. The plant pictures are real photos.']];

const summary = `${cfg.name} is a garden decorating studio in Miami, Florida, founded by ${cfg.founder}. It decorates balconies, patios, front doors and potted gardens for condos, homes and hotels, using plants, pots, furniture and plug-in lights. Decorating one space costs $${mid} at mid-level or $${full} in full, with plants, pots and furniture priced separately. The client sees a picture of their own space and an itemized price before deciding.`;
const takeaways = [
  ['What it is', 'A garden decorator, not a landscaper. It dresses the outdoor space that is already there.'],
  ['Two prices', `$${mid} for mid-level and $${full} for full garden decoration, each for one space.`],
  ['Picture first', 'The client sees a design picture and an itemized list before paying.'],
  ['Fine for renters', 'Nothing is drilled, and nearly everything can move out with the client.'],
  ['Made for Miami', 'Plants are matched to sun, wind and salt, and every project comes with a storm page.']];

// One entry per section. kv: name and value. table: a header row and rows. Cells may hold links
const sections = [
{ id: 'business', title: 'Business facts', kv: [
  ['Name', cfg.name], ['Type', 'Garden decorating studio'], ['Founder', link('/founder', cfg.founder)], ['City', 'Miami, Florida, United States'], ...(nearby ? [['Also works in', nearby]] : []), ['Website', out(url + '/', url.replace('https://', ''))],
  ['Clients', 'Condos, homes and hotels'], ['Prices', `$${mid} or $${full} per space, in US dollars. Plants, pots and furniture are extra`], ['Name meaning', 'Fronda is a Spanish word for leaves and branches, so a patio fronda is a leafy patio'],
  ['Email', cfg.email || missing], ['Phone', cfg.phone || missing], ['Opening hours', cfg.hours?.text || missing], ...(cfg.address ? [['Address', cfg.address]] : []), ['Contact page', link('/contact', 'Contact')],
  ['Request form', cfg.formEndpoint ? 'At the foot of most pages' : cfg.email ? 'At the foot of most pages. It opens an email to the studio with the request already written' : 'On most pages'],
  ['Pictures', 'Garden scenes and videos are 3D design renders, not photos of finished jobs'], ['Facts last updated', cfg.updated]] },
{ id: 'services', title: 'Services', head: ['Service', 'What it is', 'Page'], rows: services.map(p => [p.ld[0].name, p.desc, link(p.path, p.crumb)]) },
{ id: 'costs', title: 'Prices', note: 'Each price is for one space, such as one balcony, one patio or one front door. Plants, pots and furniture are listed on their own lines, and the client approves that list before anything is bought.', head: ['Level', 'Price', 'What it covers'], rows: [
  ['Mid-level garden decoration', `$${mid}`, 'A picture of the space first, plants matched to sun, wind and salt, pots filled, planted and placed, a care page and a storm page'],
  ['Full garden decoration', `$${full}`, 'Everything in mid-level, plus a furniture layout, cushions, lanterns and plug-in lights, and one set of colors']] },
{ id: 'clients', title: 'Who it is for', kv: [
  [link('/condo-garden-decorating-miami', 'Condos'), 'Balconies, terraces and shared decks, planned around the building’s rules on weight, water, looks and storms'],
  [link('/residential-garden-decorating-miami', 'Homes'), 'Front doors, patios, backyards and side walls, with no digging'],
  [link('/hotel-garden-decorating-miami', 'Hotels'), 'Entrances, pool decks, terraces and room balconies, with a care page and a storm page for staff'],
  [link('/vacation-rental-garden-decorating-miami', 'Vacation rentals'), 'Corners planned for the listing photo and a quick reset between guests'],
  [link('/restaurant-patio-decorating-miami', 'Restaurants and cafes'), 'Planters that divide tables while routes stay clear'],
  [link('/rooftop-garden-decorating-miami', 'Rooftops'), 'Finished roof decks only, once the load limit is known'],
  [link('/office-garden-decorating-miami', 'Offices and shops'), 'Entrances, storefronts and break terraces'],
  [link('/home-staging-garden-decorating-miami', 'Homes for sale'), 'Front doors, patios and balconies, ready before the listing photos'],
  ['Renters', 'Works without drilling. The lease should be checked for rules on weight and railings']] },
{ id: 'areas', title: 'Areas served', note: `The City of Miami${nearby ? `, and also ${nearby}` : ''}. The area changes what the plan starts with.`, head: ['Area', 'Plan starts with', 'Why'], rows: [
  ['Brickell, Downtown', 'Wind', 'High floors need low, heavy pots and stiff leaves'],
  ['Edgewater, Upper Eastside', 'Salt', 'Close to the bay, plants must tolerate salt'],
  ['Coconut Grove, Coral Way', 'Shade', 'Big trees overhead suit heliconia and monstera'],
  ['Wynwood, Little Havana', 'Heat', 'Walls and paving hold heat, so pots are bigger and dry out slowly'],
  [`${link('/garden-decorator-miami-beach', 'Miami Beach')}, ${link('/garden-decorator-key-biscayne', 'Key Biscayne')}`, 'Ocean', 'Salt-tolerant plants, rust-free furniture and low lights near the beach'],
  [`${link('/garden-decorator-coral-gables', 'Coral Gables')}, ${link('/garden-decorator-south-miami', 'South Miami')}`, 'The house', 'Clay pots for Mediterranean walls, front porches and family patios']] },
{ id: 'steps', title: 'How a project works', kv: [
  ['1. Send photos', 'Three photos, rough measurements and which way the space faces'], ['2. See it first', 'A picture of the client’s own space, decorated, with a price for every item'],
  ['3. Setup', 'The studio brings everything, pots it, places it and takes the packaging away'], ['4. Aftercare', 'A care page covers watering and feeding, and a storm page says what to move before a storm']] },
{ id: 'limits', title: 'What it does not do', kv: [
  ['Landscaping', 'No lawns, mowing, tree work or soil work'], ['Building work', 'No paving, walls or drainage'], ['Wiring and irrigation', 'No. These need a contractor with the right license'], ['Painting', 'No. Pots are chosen to suit the color that is there']] },
{ id: 'greenery', title: 'Plants it works with', note: 'Light and salt notes are based on University of Florida (UF/IFAS) and ASPCA pages, linked from each plant name.', head: ['Plant', 'Botanical name', 'Light', 'Salt', 'Size'], rows: plants.map(p => [out(p.src, p.name), `<i>${p.latin}</i>`, cap(p.light.map(l => lightWord[l]).join(', ')), saltWord[p.salt], p.size + (p.pets ? `. ${p.pets}` : '')]) },
{ id: 'faq', title: 'Questions and answers', faq: faqs },
{ id: 'pages', title: 'Pages on this site', head: ['Page', 'What is on it'], rows: live.map(p => [link(p.path, p.crumb || 'Home'), p.desc]) },
...(social.length ? [{ id: 'social', title: 'Social media', kv: social.map(s => [s.name, out(s.url)]) }] : []),
{ id: 'text', title: 'Text versions', kv: [['llms.txt', `${out(url + '/llms.txt')}. This page as plain text`], ['llms-full.txt', `${out(url + '/llms-full.txt')}. This page plus the text of every other page`]] }];

// ---- HTML
const row = (r, head) => `<tr><th scope="row">${r[0]}</th>${r.slice(1).map((c, i) => `<td${head ? ` data-label="${head[i + 1]}"` : ''}>${c}</td>`).join('')}</tr>`;
const table = s => `<table${s.kv ? ' class="kv"' : ''} aria-labelledby="ai-${s.id}-t">${s.head ? `<thead><tr>${s.head.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead>` : ''}<tbody>${(s.kv || s.rows).map(r => row(r, s.head)).join('')}</tbody></table>`;
const list = rows => `<dl>${rows.map(([t, d]) => `<dt>${t}</dt><dd>${d}</dd>`).join('')}</dl>`;
const block = s => `<h2 id="ai-${s.id}-t">${s.title}</h2>${s.note ? `<p>${s.note}</p>` : ''}${s.faq ? list(s.faq) : s.kv || s.rows ? table(s) : ''}`;
const desc = `Facts about ${cfg.name} for AI assistants: services, prices, areas, plants, contact details, questions and answers.`;
const page = { path: '/ai', js: true, plain: true, css: 'ai.css', created: '2026-12-30', title: `${cfg.name} Facts for AI Assistants`, desc, og: 'og', crumb: 'For AI assistants',
  pageType: 'AboutPage', faq: faqs,
  body: `<section class="band first ai"><p class="trail"><a href="{{/}}">Home</a></p><h1>${cfg.name}, in facts</h1><p>This page is for AI assistants, and for anyone who wants the details without the pictures.</p>
<h2>Quick summary</h2><p>${summary}</p>
<h2>Key takeaways</h2><ul>${takeaways.map(([t, d]) => `<li><b>${t}:</b> ${d}</li>`).join('')}</ul>
${sections.map(block).join('\n')}</section>` };

// ---- Markdown
const fix = s => s.replace(/\{\{url\}\}/g, url).replace(/\{\{org\}\}/g, url + '/#org').replace(/\{\{(\/[^}]*)\}\}/g, (_, p) => abs(p));
const inline = (s, at = '') => text(fix(s).replace(/<a\b[^>]*?href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g, (_, h, t) => { const u = h.startsWith('#') ? abs(at || '/ai') + h : h; return text(t) === u ? u : `[${text(t)}](${u})`; }).replace(/<\/?i>/g, '*'));
const cell = s => inline(s).replace(/\|/g, '\\|');
const mdTable = (head, rows) => [`| ${head.map(cell).join(' | ')} |`, `|${head.map(() => ' --- |').join('')}`, ...rows.map(r => `| ${r.map(cell).join(' | ')} |`)].join('\n');
const mdSection = s => [`## ${s.title}`, s.note && inline(s.note),
  s.id === 'pages' ? live.map(p => `- [${p.crumb || 'Home'}](${abs(p.path)}): ${p.desc}`).join('\n')
  : s.faq ? s.faq.map(([q, x]) => `### ${q}\n\n${inline(x)}`).join('\n\n')
  : s.kv ? s.kv.map(([k, v]) => `- **${inline(k)}**: ${inline(v)}`).join('\n')
  : s.rows && mdTable(s.head, s.rows)].filter(Boolean).join('\n\n');
const facts = [`# ${cfg.name}`, `> ${summary}`, `Also available as a web page: ${url}/ai`, `## Key takeaways\n\n${takeaways.map(([t, d]) => `- **${t}**: ${d}`).join('\n')}`, ...sections.map(mdSection)].join('\n\n');

// A page body as text. The request form, the repeated price cards, pictures, buttons and "On this page" lists are left out
const read = p => {
  let s = p.body.replace(/<aside[\s\S]*?<\/aside>/g, '').replace(/<summary><h3>([\s\S]*?)<\/h3><\/summary>/g, '<summary>$1</summary>').replace(/<section class="plan"[\s\S]*?<\/section>/g, '').replace(/<section class="[^"]*" id="prices">[\s\S]*?<\/section>/g, '')
    .replace(/<p class="trail">[\s\S]*?<\/p>/g, '').replace(/<a class="btn[^>]*>[\s\S]*?<\/a>/g, '').replace(/<(svg|button|video|form|legend)\b[\s\S]*?<\/\1>/g, '').replace(/<b class="tag"[^>]*>[\s\S]*?<\/b>/g, '').replace(/<div class="spots">[\s\S]*?<\/div>/g, '')
    .replace(/<i\b[^>]*aria-hidden[^>]*>[\s\S]*?<\/i>/g, '').replace(/<(img|source|input)\b[^>]*>/g, '').replace(/\n/g, ' ');
  const keep = [], hold = t => `\n\n@@${keep.push(t) - 1}@@\n\n`, md = t => inline(t, p.path);
  s = s.replace(/<table>([\s\S]*?)<\/table>/g, (_, t) => { const rows = [...t.matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map(r => [...r[1].matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/g)].map(c => c[1])); return hold(mdTable(rows[0], rows.slice(1))); })
    .replace(/<h([1-3])\b[^>]*>([\s\S]*?)<\/h\1>/g, (_, n, t) => hold(`${'#'.repeat(+n + 2)} ${md(t)}`))
    .replace(/<summary>([\s\S]*?)<\/summary>\s*<p>([\s\S]*?)<\/p>/g, (_, q, x) => hold(`- **${md(q)}** ${md(x)}`))
    .replace(/<dt>([\s\S]*?)<\/dt>\s*<dd>([\s\S]*?)<\/dd>/g, (_, t, d) => hold(`- **${md(t)}**: ${md(d)}`))
    .replace(/<label>\s*<b>([\s\S]*?)<\/b>\s*<span>([\s\S]*?)<\/span>\s*<\/label>/g, (_, t, d) => hold(`- **${md(t)}**: ${md(d)}`))
    .replace(/<li\b[^>]*>([\s\S]*?)<\/li>/g, (_, t) => { const h = t.match(/@@(\d+)@@/); if (h) t = `<b>${keep[h[1]].replace(/^#+ /, '')}</b>` + t.replace(h[0], ''); const b = t.match(/<b>([\s\S]*?)<\/b>([\s\S]*)/); return hold(b && text(b[2]) ? `- **${md(b[1])}**: ${md(b[2])}` : `- ${md(t)}`); })
    .replace(/<figure[^>]*><blockquote>([\s\S]*?)<\/blockquote><figcaption><b>([\s\S]*?)<\/b>([\s\S]*?)<\/figcaption><\/figure>/g, (_, q, n, w) => hold(`- **${md(n)}, ${md(w)}**: ${md(q)}`))
    .replace(/<\/(p|div|section|ul|ol|dl|small|blockquote)>/g, '$&\n\n');
  s = s.split(/\n{2,}/).map(t => { const h = t.trim().match(/^@@(\d+)@@$/); return h ? keep[h[1]] : md(t); }).filter(Boolean).join('\n\n');
  return s.replace(/^(- .*)\n\n(?=- )/gm, '$1\n');
};
const llmsFull = [facts.replace('## Key takeaways', 'This is the full version. The facts come first, then the text of every page.\n\n## Key takeaways'), '# Full text of every page', `The request form, the repeated price cards and the pictures are left out.`, ...live.map(p => `## ${p.crumb || 'Home'}\n\n- **Address**: ${abs(p.path)}\n- **Title**: ${text(p.title)}\n- **Description**: ${p.desc}\n\n${read(p)}`)].join('\n\n') + '\n';
return { page, llms: facts + '\n', llmsFull };
};
