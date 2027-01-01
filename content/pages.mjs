import { plants, lightWord } from './plants.mjs';
import { inner } from './inner.mjs'; import { library } from './library.mjs';
import fs from 'node:fs';
const cfg = JSON.parse(fs.readFileSync('site.config.json', 'utf8'));
const S = { ifasSalt: 'https://gardeningsolutions.ifas.ufl.edu/plants/ornamentals/simple-list-salt-tolerant-plants/', nhc: 'https://www.nhc.noaa.gov/aboutgloss.shtml' };
const a = (u, t) => `<a href="${u}" rel="noopener">${t}</a>`, CTA = 'Get my garden plan';
// Phones get their own crop (made by phone_images.py). The sizes are a little smaller than the picture on screen, so a very sharp phone does not fetch the computer-size file.
const crop = (n, w, h, img) => n ? `<picture><source media="(max-width:760px)" srcset="{{s:img/${n}.webp}}" width="${w}" height="${h}">${img}</picture>` : img;
const pic = (n, alt, { w = 2560, h = 1707, sizes = '100vw', phone } = {}) => crop(phone && n + '-phone', 900, 900, `<img src="{{s:img/${n}-1600.webp}}" srcset="{{s:img/${n}-800.webp}} 800w, {{s:img/${n}-1600.webp}} 1600w" sizes="(max-height:500px) 40vw, ${sizes}" width="${w}" height="${h}" alt="${alt}" loading="lazy" decoding="async">`);
// A picture that turns into a silent video. data-play: loop, or once (plays when scrolled to, then offers a replay). data-wide: skip on phones. Phones and tablets get smaller files (phone, mid).
const film = (still, src, { mode = 'once', wide = false, phone, mid, label }) => `<div class="film" data-play="${mode}"${wide ? ' data-wide' : ''}>${still}<video data-src="{{s:video/${src}}}"${phone ? ` data-phone="{{s:video/${phone}}}"` : ''}${mid ? ` data-mid="{{s:video/${mid}}}"` : ''} muted playsinline${mode === 'loop' ? ' loop' : ''} preload="none" tabindex="-1" aria-hidden="true"></video><button type="button" hidden aria-label="Play ${label}" data-label="${label}"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path class="i-play" d="M7 4.5v15l12.5-7.5z"/><path class="i-pause" d="M6.5 5h4v14h-4zM13.5 5h4v14h-4z"/><path class="i-again" d="M12 5V1.8L7 6.3l5 4.5V7.4a5.6 5.6 0 1 1-5.6 5.6H4A8 8 0 1 0 12 5z"/></svg></button></div>`;

// The patio that builds itself while you scroll: every item and its shadow is its own see-through picture (made by renders/photo/web_layers.py)
const layers = JSON.parse(fs.readFileSync('content/layers.json', 'utf8')), cut = JSON.parse(fs.readFileSync('content/cutouts.json', 'utf8'));
const layer = (name, b, cls, extra = '') => `<img class="${cls}" src="{{s:img/patio/${name}-1280.webp}}" srcset="{{s:img/patio/${name}-1280.webp}} ${Math.round(b.pw / 2)}w, {{s:img/patio/${name}-2560.webp}} ${b.pw}w" sizes="(max-width:760px) ${Math.ceil(b.w * .95)}vw, (max-height:500px) ${Math.ceil(b.w * .5)}vw, ${Math.ceil(b.w * 1.05)}vw" width="${b.pw}" height="${b.ph}" style="left:${b.l}%;top:${b.t}%;width:${b.w}%${extra}" alt="" loading="lazy" decoding="async">`;
const base = `<img class="base" src="{{s:img/bare-1600.webp}}" srcset="{{s:img/bare-800.webp}} 800w, {{s:img/bare-1600.webp}} 1600w, {{s:img/bare-2560.webp}} 2560w" sizes="(max-width:760px) 95vw, (max-height:500px) 50vw, 105vw" width="2560" height="1440" alt="" loading="lazy" decoding="async">`;
const items = layers.filter(l => l.shade), sketch = layers.find(l => l.name === 'sketch');
const pots = (g, label) => `<div class="pots ${g}" role="img" aria-label="${label}" style="aspect-ratio:${cut[g].ratio}">${cut[g].parts.map((c, i) => `<img src="{{s:img/cut/${g}${i}.webp}}" srcset="{{s:img/cut/${g}${i}-s.webp}} ${Math.round(c.pw / 2)}w, {{s:img/cut/${g}${i}.webp}} ${c.pw}w" sizes="(max-width:760px) ${Math.round(c.w * (g === 'corner' ? 2.6 : 1.5))}px, ${Math.round(c.w * (g === 'corner' ? 5.2 : 4.4))}px" width="${c.pw}" height="${c.ph}" style="left:${c.l}%;bottom:${c.b}%;width:${c.w}%;--d:${i}" alt="" loading="lazy" decoding="async">`).join('')}</div>`;

// Objects on the front layer: they stand on cards, hang from edges or reach in from the side of the screen (made by renders/photo/front.py)
const near = JSON.parse(fs.readFileSync('content/front.json', 'utf8'));
const front = (n, cls = '') => `<img class="front ${n}${cls && ' ' + cls}" src="{{s:img/front/${n}.webp}}" srcset="{{s:img/front/${n}-s.webp}} 400w, {{s:img/front/${n}.webp}} ${near[n].w}w" sizes="(max-width:760px) 130px, 276px" width="${near[n].w}" height="${near[n].h}" alt="" loading="lazy" decoding="async">`;

const icon = d => `<svg viewBox="0 0 32 32" width="38" height="38" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
// The first screen is three pictures with the headline between them: the wall and its shadows, then the tree, then the other plants and the furniture (renders/photo/opening.py)
const tall = '(max-width:760px) and (min-height:501px),(max-aspect-ratio:11/10)';
const stage = (n, alt, more = '') => `<picture class="s-${n}"><source type="image/avif" media="${tall}" srcset="{{s:img/hero/${n}-tall-720.avif}} 720w, {{s:img/hero/${n}-tall.avif}} 1080w" sizes="100vw" width="1080" height="2100"><source media="${tall}" srcset="{{s:img/hero/${n}-tall.webp}}" width="1080" height="2100"><img src="{{s:img/hero/${n}-1600.webp}}" srcset="{{s:img/hero/${n}-1600.webp}} 1600w, {{s:img/hero/${n}-2560.webp}} 2560w" sizes="(max-height:500px) 60vw, 100vw" width="2560" height="1520" alt="${alt}"${more}></picture>`;

const promises = [
  ['Price agreed first', 'Every item and its cost, before we buy.', '<path d="M7 3h18v26l-4.5-3-4.5 3-4.5-3L7 29zM12 10h8M12 15h8M12 20h4"/>'],
  ['Fine for renters', 'No drilling. It all moves out with you.', '<circle cx="11" cy="12" r="6.5"/><path d="M16 16.5 27 27.5M22.5 23l3-3"/>'],
  ['Plants for Miami', 'Matched to your sun, wind and sea air.', '<path d="M16 29V14M16 22C8 21 5 16 5 9c7 0 11 5 11 13zM16 17c0-7 4-11 11-12 0 7-4 12-11 12z"/>'],
  ['Storm plan included', 'What to bring inside, and when.', '<path d="M3 12h16a4 4 0 1 0-4-4M3 18h21a4 4 0 1 1-4 4M3 24h9a3 3 0 1 1-3 3"/>']];

const spaces = [
  ['wide', film(pic('courtyard', 'Design render of a walled courtyard at dusk with string lights, lanterns, a teak table and two chairs', { h: 1706, sizes: '60vw', phone: true }), 'evening-lights.mp4', { phone: 'evening-lights-phone.mp4', mid: 'evening-lights-mid.mp4', label: 'the evening lights video' }), 'Patios and courtyards', 'Seating, shade plants and warm light, so people stay outside after dinner.', '/patio-decorating-miami', 'Patio decorating', 'lantern'],
  ['', pic('balcony', 'Design render of a high balcony over blue water with a teak table, two chairs and large potted plants', { sizes: '40vw', phone: true }), 'Balconies', 'Heavy pots, tough plants and nothing that can blow off the 30th floor.', '/balcony-decorating-miami', 'Balcony decorating', 'leafy'],
  ['', pic('entry', 'Design render of a white house front with a coral door between two matching green pots', { sizes: '40vw', phone: true }), 'Front doors', 'Two good pots and a clear path make the whole house look cared for.', '/front-door-decorating-miami', 'Front door decorating', 'shrub'],
  ['wide', pic('pots', 'Design render of eight potted plants grouped against a deep green wall', { sizes: '60vw', phone: true }), 'Pots and planters', 'One strong group of pots, planted for the light you have.', '/potted-garden-design-miami', 'Potted garden design', 'stack']];

// What the studio promises. The first one is the big card. Only list what every client really gets
const sure = [
  ['If the picture isn’t right, you can say no.', 'You have paid nothing at that point, and you owe us nothing.'],
  ['Your own pots can stay', 'Good chairs and planters go back into the design, so you buy less.'],
  ['One space at a time', 'Start with a front door. Add the patio when you feel like it.'],
  ['A straight answer', 'If the job needs a landscaper or an electrician, we tell you.'],
  ['Someone to ask', 'Call or email any day of the week, from 9 AM to 7 PM.']];
const sureBlock = `<section class="band rose" id="sure"><div class="in"><div class="rhead"><div><h2>What you can count on</h2></div>${pots('shelf', 'A fern in a basket, a watering can and a striped plant in a coral pot')}</div><div class="quotes swipe" role="group" aria-label="What you can count on">${sure.map(([t, d]) => `<div class="vow"><h3>${t}</h3><p>${d}</p></div>`).join('')}</div></div></section>`;

// Reviews from clients, in their own words, so do not reword them. Only use them with the client's permission. The first one is the big green card
const reviews = [
  ['We appreciated being able to see the design and pricing before making a decision. Everything was clearly explained, and the final setup matched what we had discussed. A great experience from beginning to end.', 'Emily W.', 'Edgewater, Miami'],
  ['Patio Fronda did an amazing job transforming our condo balcony in Brickell. We wanted something elegant, tropical, and relaxing, and the final result was even better than expected. Every detail was thoughtfully arranged!', 'Jessica M.', 'Brickell, Miami'],
  ['We wanted to give our patio a fresh look without spending a fortune. Patio Fronda understood exactly what we were looking for. The plants, pots, and decorations came together beautifully. Highly recommend their service!', 'Daniel R.', 'Miami Beach'],
  ['Finding plants and outdoor decorations that can handle Miami’s weather isn’t easy. Patio Fronda made the entire process simple and helped us choose beautiful plants that fit our outdoor space perfectly.', 'Sophia L.', 'Coral Gables'],
  ['Our condo balcony was practically empty before we contacted Patio Fronda. They transformed it into a beautiful little outdoor retreat. The design was modern, tasteful, and perfectly suited to our space.', 'Michael T.', 'Downtown Miami'],
  ['What impressed us most was the attention to detail. From choosing the right pots to arranging the plants and lighting, everything looked carefully planned. Our patio finally feels like an extension of our home.', 'Isabella C.', 'Coconut Grove'],
  ['We wanted our home’s entrance to look more welcoming, and Patio Fronda delivered exactly that. The beautiful planters and greenery completely changed the appearance of our front door. Such a lovely transformation!', 'Andrew P.', 'Wynwood, Miami'],
  ['We wanted a more inviting patio where we could enjoy evenings with family and friends. Patio Fronda helped bring that vision to life with beautiful plants, comfortable arrangements, and warm lighting.', 'Christopher B.', 'Key Biscayne'],
  ['We needed an attractive outdoor setup for our Miami vacation rental. The result looks fantastic and gives the property a much more welcoming feel. We especially appreciated the practical decorating ideas.', 'Olivia S.', 'Little Havana, Miami'],
  ['If you’re looking to upgrade your balcony, patio, or outdoor space in Miami, Patio Fronda is worth checking out. Their designs are beautiful, the process is straightforward, and the attention to detail really stands out.', 'Matthew D.', 'South Miami']];
const reviewBlock = `<section class="band" id="reviews"><div class="in"><h2>What clients say</h2><div class="voices swipe" role="group" aria-label="Client reviews">${reviews.map(([q, n, w]) => `<figure><blockquote>${q}</blockquote><figcaption><b>${n}</b>${w}</figcaption></figure>`).join('')}</div></div></section>`;

const why = [
  [28.5, 74, 'Heavy clay pots', 'They sit low and weigh a lot, so wind has a hard time tipping them.'],
  [38.5, 71, 'Furniture that folds', 'The table and both chairs fold flat and go indoors before a storm.'],
  [17.2, 86, 'Light without wiring', 'A lantern needs no socket, no cable and no holes in the wall.'],
  [66, 47.5, 'A clear railing', 'Nothing hangs on it and nothing balances on it, so nothing can fall.'],
  [86, 61, 'Five plants, not fifteen', 'Fewer, bigger pots look calmer, and they dry out more slowly.']];

const steps = [
  ['Send photos', 'Three photos, rough measurements and which way the space faces.'],
  ['See it first', 'You get a picture of your own space, decorated, with a price for every item.'],
  ['We set it up', 'We bring everything, pot it, place it and take the packaging away.'],
  ['Keep it alive', 'One page covers watering, feeding and what to move before a storm.']];
const care = [[50, 51, 'Bring in before a storm'], [68, 21, 'Feed'], [90, 46, 'Water']];

// One patio in three sets of colours (renders/photo/looks.py). Only the picked picture shows
const looks = [
  ['coral', 'Coral and clay', 'Pink plaster, plain clay pots and a striped cushion.', ['#e39b8f', '#b5623f', '#fbf3e8']],
  ['white', 'White and quiet', 'White plaster and pale pots, so the leaves stand out.', ['#fbf6ee', '#e6d3b8', '#4c7a45']],
  ['green', 'Green and gold', 'Deep green plaster with coral and yellow pots.', ['#2f7355', '#e2725b', '#efb13f']]];

// What the client gets, as four sheets of paper. The list matches the patio in the picture above it
const priced = [['Floor pots, planted', '5'], ['Table plant', '1'], ['Folding chair and cushion', '1'], ['Folding table', '1'], ['Lantern', '1'], ['Delivery and setting up', '1 visit']];
const tick = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path pathLength="1" d="m3 10.5 4.6 4.7L17 5"/></svg>';
const sheet = rows => `<ul>${rows.map(([t, d], i) => `<li style="--d:${i}">${tick}<b>${t}</b>${d}</li>`).join('')}</ul>`;

const strip = ids => `<ul class="strip swipe" aria-label="Plants">${ids.map(i => plants.find(p => p.id === i)).map(p => `<li><img src="{{s:img/plants/${p.id}.webp}}" srcset="{{s:img/plants/${p.id}-s.webp}} 460w, {{s:img/plants/${p.id}.webp}} 600w" sizes="(max-width:760px) 150px, (max-width:1080px) 30vw, 220px" width="600" height="750" alt="${p.name}" loading="lazy" decoding="async"><div class="card"><b>${p.name}</b><span>${p.light.map(l => lightWord[l]).join(', ')}</span></div></li>`).join('')}</ul>`;
const radio = on => ([v, t]) => `<label for="sp-${v}"><input type="radio" id="sp-${v}" name="space" value="${t}"${v === on ? ' checked' : ''}><span>${t}</span></label>`;

const spaceCards = () => spaces.map(([c, img, t, d, v, l, f]) => `<div class="room ${c}"><div class="frame">${img}</div><div class="card">${front(f)}<h3>${t}</h3><p>${d}</p><a class="link" href="{{${v}}}">${l}</a></div></div>`).join('');
// The request form that ends every page. chips: what can be picked, on: the one ticked first
const planBlock = (title, chips = [['patio', 'Patio'], ['balcony', 'Balcony'], ['door', 'Front door'], ['pots', 'Pots']], on = chips[0][0]) => `<section class="plan" id="plan"><div class="stage" aria-hidden="true"><div class="scene">${base}${[0, 5].map(i => layer('shade' + i, items[i].shade, 'shade') + layer('item' + i, items[i].item, 'item')).join('')}</div></div><div class="in"><div class="words"><h2>${title}</h2><ol><li>We ask you for a few photos.</li><li>You get a picture and an itemized price.</li><li>You decide. Nothing is ordered until you say yes.</li></ol></div>
<form id="ask" novalidate>${front('leafy')}<fieldset><legend>What should we decorate?</legend><div class="chips">${chips.map(radio(on)).join('')}</div></fieldset><label for="who">Your name<input id="who" name="name" type="text" autocomplete="name" autocapitalize="words" enterkeyhint="next"></label><label for="mail">Email<input id="mail" name="email" type="email" inputmode="email" autocomplete="email" autocapitalize="off" spellcheck="false" enterkeyhint="send"></label><label for="notes">Anything we should know? <span>Optional</span><textarea id="notes" name="message" rows="2"></textarea></label><button class="btn" type="submit">${CTA}</button><p id="sent" role="status">No payment now, and no obligation.</p></form></div></section>
<a class="btn stick" href="#plan">${CTA}</a>`;
const { pages: more, trio, reads, tools } = inner({ a, S, CTA, crop, strip, sheet, cfg, prices: cfg.prices, spaces: spaceCards, plan: planBlock });

export const pages = [
{ path: '/', js: true, title: 'Garden Decorators in Miami | Patio Fronda', desc: 'Patio Fronda is a Miami garden decorating studio. We style balconies, patios, front doors and pots, and you see a picture and an itemized price first.', og: 'og',
body: `<section class="hero">${film(stage('back', 'Design render of a Miami patio: pink plaster wall, checkerboard tile, a tall palm, a teak table and chair, and large potted plants', ' fetchpriority="high"'), 'wall-breeze.mp4', { mode: 'loop', wide: true, label: 'the moving shadows' })}
<h1><span>Garden decorators</span> <span>in Miami</span></h1>
${stage('tree', '')}${stage('front', '')}
<div class="words"><p class="lede">We style patios, balconies and front doors with plants, pots, furniture and lights. You see a picture and a price first.</p><p class="acts"><a class="btn" href="#plan">${CTA}</a><a class="link" href="#spaces">See our looks</a></p></div>
<ul class="promises" aria-label="What every project includes">${promises.map(([t, d, i]) => `<li>${icon(i)}<div><b>${t}</b><p>${d}</p></div></li>`).join('')}</ul></section>

<section class="band" id="spaces"><div class="in">${front('hang')}<h2>Four places we decorate</h2><p class="big">These are 3D design previews. You get one of your own space before you decide.</p>
<div class="grid swipe" role="group" aria-label="Places we decorate">${spaceCards()}</div></div></section>

<section class="walk" id="walk">${film(crop('walk-phone', 1000, 1143, '<img src="{{s:img/walk-1600.webp}}" srcset="{{s:img/walk-800.webp}} 800w, {{s:img/walk-1600.webp}} 1600w, {{s:img/walk-2560.webp}} 2560w" sizes="(max-height:500px) 45vw, 100vw" width="2560" height="1440" alt="Design render of a cream garden wall with a green bench, a small table set for tea and big potted plants" loading="lazy" decoding="async">'), 'garden-walk.mp4', { mode: 'loop', phone: 'garden-walk-phone.mp4', mid: 'garden-walk-mid.mp4', label: 'the garden walk video' })}
<div class="words"><h2>Take a slow walk past the pots</h2><p>One bench, one small table and a handful of plants. This is a 3D design, so nothing has been bought yet.</p><a class="link" href="#plan" data-space="patio">Plan one like this</a></div></section>

${sureBlock}

<section class="ba" id="ba"><h2>Same front door. Drag to decorate it.</h2><div>${crop('entry-tall', 960, 1200, '<img src="{{s:img/entry-1600.webp}}" srcset="{{s:img/entry-1600.webp}} 1600w, {{s:img/entry-2560.webp}} 2560w" sizes="(max-height:500px) 45vw, 100vw" width="2560" height="1707" alt="Design render of the same front door with matching green pots, a geranium, leafy plants and a watering can" loading="lazy" decoding="async">')}${crop('entrybare-tall', 960, 1200, '<img class="before" src="{{s:img/entrybare-1600.webp}}" srcset="{{s:img/entrybare-1600.webp}} 1600w, {{s:img/entrybare-2560.webp}} 2560w" sizes="(max-height:500px) 45vw, 100vw" width="2560" height="1707" alt="Design render of a coral front door with nothing around it" loading="lazy" decoding="async">')}<input type="range" id="ba-r" min="0" max="100" value="50" aria-label="Slide to compare the empty and the decorated front door"><i aria-hidden="true"></i></div></section>

<section class="band" id="why">${front('near1', 'edge')}<div class="in why"><div class="spots">${pic('balcony', 'Design render of a balcony with five numbered details, explained in the list', { sizes: '(max-width:760px) 60vw, (max-width:960px) 92vw, 60vw' })}${why.map(([x, y], i) => `<i style="left:${x}%;top:${y}%" aria-hidden="true">${i + 1}</i>`).join('')}</div>
<div class="card"><h2>Why this balcony works</h2><ol class="swipe" aria-label="Five reasons">${why.map(([, , t, d]) => `<li><b>${t}</b>${d}</li>`).join('')}</ol></div></div></section>

<section class="build" id="process"><div class="stage"><div class="scene" role="img" aria-label="Design render: an empty patio is sketched, then fills with pots, plants, a chair, a table and a lantern">${base}${layer('sketch', sketch.item, 'sketch')}${items.map((l, i) => layer('shade' + i, l.shade, 'shade') + layer('item' + i, l.item, 'item')).join('')}<span class="snap"></span>${care.map(([x, y, t], i) => `<b class="tag" style="left:${x}%;top:${y}%;--d:${i}">${t}</b>`).join('')}</div>
<div class="words"><h2>How a project runs</h2><ol class="steps">${steps.map(([t, d]) => `<li><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol><p class="acts"><a class="btn" href="#plan">${CTA}</a></p></div></div></section>

<section class="band leaf papers" id="papers"><div class="in"><h2>What you get on paper</h2><p class="big">The picture and the price list come before you decide. The care page and the storm page come on the day we set it up.</p>
<div class="sheets swipe" role="group" aria-label="The four sheets"><div class="sheet pic">${crop('look-coral-phone', 900, 947, '<img src="{{s:img/look-coral-1600.webp}}" srcset="{{s:img/look-coral-800.webp}} 800w, {{s:img/look-coral-1600.webp}} 1600w" sizes="(max-height:500px) 30vw, 54vw" width="2560" height="1440" alt="Design render of a decorated pink patio, used as the example picture" loading="lazy" decoding="async">')}<div><h3>The picture</h3><p>Your own space, decorated. Tell us what to change.</p></div></div>
<div class="sheet list"><h3>The price list</h3><p>Every pot, plant and chair on its own line.</p><dl>${priced.map(([t, n]) => `<div><dt>${t}</dt><dd>${n}</dd></div>`).join('')}</dl><small>An example for the patio in the picture. Yours has a price on every line.</small></div>
<div class="sheet care"><h3>The care page</h3>${sheet([['Water', 'When the top inch of soil feels dry.'], ['Feed', 'In spring and summer, as the label says.'], ['Tidy', 'Cut off brown leaves whenever you see them.']])}</div>
<div class="sheet storm"><h3>The storm page</h3>${sheet([['Bring inside', 'The lantern, the cushion and the table plant.'], ['Fold and bring inside', 'The chair and the table.'], ['Lay down', 'Tall pots, away from the glass.']])}</div></div></div></section>

<section class="band rose" id="looks">${front('near2', 'edge')}<div class="in"><h2>One patio, three looks</h2><p class="big">Same chair, same table, same plants. Pick a set of colors and see how much the wall and the pots change.</p>
<div class="looks"><div class="pics">${looks.map(([k, t, d]) => crop(`look-${k}-phone`, 900, 947, `<img class="l-${k}" src="{{s:img/look-${k}-1600.webp}}" srcset="{{s:img/look-${k}-800.webp}} 800w, {{s:img/look-${k}-1600.webp}} 1600w, {{s:img/look-${k}-2560.webp}} 2560w" sizes="(max-height:500px) 45vw, 90vw" width="2560" height="1440" alt="Design render, ${t}: ${d.replace(/\.$/, '').toLowerCase()}" loading="lazy" decoding="async">`)).join('')}</div>
<fieldset><legend>Pick a look</legend>${looks.map(([k, t, d, c], i) => `<label><input type="radio" name="look" id="look-${k}"${i ? '' : ' checked'}><b><i aria-hidden="true">${c.map(x => `<u style="background:${x}"></u>`).join('')}</i><span>${t}</span></b><span>${d}</span></label>`).join('')}</fieldset></div>
<p class="note">Renting, or happy with your wall? We match the pots and cushions to the color you already have.</p></div></section>

<section class="band" id="plants"><div class="in"><h2>Plants that handle Miami</h2>${strip(['seagrape', 'muhly-grass', 'firebush', 'saw-palmetto', 'heliconia', 'beach-sunflower'])}
<div class="split"><div><h2>Where you live changes the plan</h2><p>We work in <a href="{{/garden-decorator-miami}}">Miami</a>, and in Miami Beach, Coral Gables, Key Biscayne and South Miami. A pot that thrives in the Grove can struggle on a high floor in Brickell.</p>${pots('corner', 'A geranium, a green shrub, a lantern and a leafy plant in a white pot')}</div><dl class="areas"><div><dt><a href="{{/garden-decorator-brickell}}">Brickell</a> and <a href="{{/garden-decorator-downtown-miami}}">Downtown</a></dt><dd>Wind first. Low, heavy pots and stiff leaves, checked against your building’s balcony rules.</dd></div><div><dt><a href="{{/garden-decorator-edgewater}}">Edgewater</a> and <a href="{{/garden-decorator-upper-eastside}}">Upper Eastside</a></dt><dd>Salt first. The University of Florida advises ${a(S.ifasSalt, 'salt-tolerant plants')} close to the water.</dd></div><div><dt><a href="{{/garden-decorator-coconut-grove}}">Coconut Grove</a> and <a href="{{/garden-decorator-coral-way}}">Coral Way</a></dt><dd>Shade first. Big trees overhead mean heliconia and monstera, not sun lovers.</dd></div><div><dt><a href="{{/garden-decorator-wynwood}}">Wynwood</a> and <a href="{{/garden-decorator-little-havana}}">Little Havana</a></dt><dd>Heat first. Walls and paving hold it, so we use bigger pots that dry out slowly.</dd></div></dl></div></div></section>

<section class="band leaf" id="places"><div class="in"><h2>Condos, homes and hotels</h2><p class="big">The plants may be the same. The rules, the doors and the people walking past are not.</p>${trio()}</div></section>

${reviewBlock}

<section class="band rose" id="questions"><div class="in split"><div><h2>Decorator or landscaper?</h2><p>A garden decorator dresses the outdoor space you already have. A landscaper changes the ground it sits on. <a href="{{/blog/garden-decorator-vs-landscaper}}">See who does which job</a>.</p>
<table><colgroup><col><col><col></colgroup><thead><tr><th scope="col"></th><th scope="col">Decorator</th><th scope="col">Landscaper</th></tr></thead><tbody>
<tr><th scope="row">Works on</th><td>Pots, plants, furniture, lights</td><td>Soil, lawns, trees, paving</td></tr>
<tr><th scope="row">Good for</th><td>Balconies, patios, rentals</td><td>Yards, new builds, drainage</td></tr>
<tr><th scope="row">Moves with you</th><td>Nearly everything</td><td>Very little</td></tr>
<tr><th scope="row">Digging</th><td>Little or none</td><td>Usually</td></tr></tbody></table></div>
<div class="faq"><h2>Questions people ask first</h2>
<details open><summary><h3>What do I get before I pay?</h3></summary><p>A picture of your own space, decorated, and a price for every item in it. If you say no, that is the end of it.</p></details>
<details><summary><h3>How much does a garden decorator cost in Miami?</h3></summary><p>We charge $${cfg.prices.mid} for mid-level garden decoration and $${cfg.prices.full} for full garden decoration. Plants, pots and furniture are listed separately, with a price on every line. <a href="{{/pricing}}">See what each price covers</a>.</p></details>
<details><summary><h3>Can you decorate a rental?</h3></summary><p>Yes. Pots, rugs, furniture and plug-in lights need no drilling, and they leave with you. <a href="{{/guides/renters-patio-balcony}}">Check your lease</a> for rules on weight and railings.</p></details>
<details><summary><h3>What if I always kill plants?</h3></summary><p>Tell us. We use fewer, tougher plants in bigger pots, and the care page says <a href="{{/blog/watering-potted-plants-miami}}">how much to water and how often</a>.</p></details>
<details><summary><h3>What do you do before a hurricane?</h3></summary><p>Your plan names <a href="{{/guides/hurricane-prep-patio-balcony}}">what comes inside</a> and what gets laid flat. Start when a hurricane watch is issued, ${a(S.nhc, 'about 48 hours')} before storm winds are expected.</p></details>
<details><summary><h3>Do you do irrigation, paving or wiring?</h3></summary><p>No. Those need a contractor with the right license. We work with what is already built.</p></details></div></div><div class="in">${reads(['/guides/first-time-garden-decorating', '/guides/balcony-plants-high-floors', '/blog/garden-decorator-cost-miami', ['/questions', 'Common questions, answered'], ['/guides', 'All garden guides'], ['/blog', 'The garden blog']], 'Read before you start')}</div></section>

${planBlock('See your space decorated before you spend anything')}` },
...more, ...library(tools).pages
];
