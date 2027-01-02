// The Miami page and one page per neighborhood. The nearby cities are in cities.mjs.
// Text is written in a light markup that md() below turns into HTML: ## slug | Heading, ### Heading, - list, 1. list, | table |, [text](/page) and [text](https://...).
import { cities } from './cities.mjs'; import { depth } from './depth.mjs';
const inline = s => s.replace(/\[([^\]]+)\]\((\/[^)]*)\)/g, '<a href="{{$2}}">$1</a>').replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g, '<a href="$2" rel="noopener">$1</a>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
const block = (b, first) => {
  const l = b.split('\n').map(x => x.trim());
  if (/^## /.test(b)) { const [id, t] = b.slice(3).split(' | '); return `<h2 id="${id}">${t}</h2>`; }
  if (/^### /.test(b)) return `<h3>${b.slice(4)}</h3>`;
  if (/^- /.test(b)) return `<ul>${l.map(x => `<li>${inline(x.slice(2))}</li>`).join('')}</ul>`;
  if (/^1\. /.test(b)) return `<ol>${l.map(x => `<li>${inline(x.replace(/^\d+\. /, ''))}</li>`).join('')}</ol>`;
  if (/^\|/.test(b)) { const [head, ...rows] = l.map(x => x.slice(1, -1).split('|').map(c => inline(c.trim()))); return `<div class="tbl"><table><thead><tr>${head.map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${rows.map(([k, ...r]) => `<tr><th scope="row">${k}</th>${r.map((c, i) => `<td data-label="${head[i + 1]}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`; }
  return `<p${first ? ' class="answer"' : ''}>${inline(l.join(' '))}</p>`;
};
export const md = s => s.trim().split(/\n\s*\n/).map((b, i) => block(b.trim(), !i)).join('\n');
export const faqs = l => l.map(([q, x]) => [q, inline(x)]);
export const alts = {
  balcony: 'Design render of a high balcony over blue water with a teak table, two chairs and large potted plants',
  courtyard: 'Design render of a walled courtyard at dusk with string lights, lanterns, a teak table and two chairs',
  entry: 'Design render of a white house front with a coral door between two matching green pots',
  pots: 'Design render of eight potted plants grouped against a deep green wall',
  condo: 'Design render of a condo terrace over the water at sunset with a glass railing, lanterns, two folding chairs and potted plants',
  home: 'Design render of a house wall with green shutters, a green bench under the window and a row of potted plants',
  hotel: 'Design render of a hotel pool terrace with a pink wall, two painted green arches, cream benches and matching green pots',
  walk: 'Design render of a cream garden wall with a green bench, a small table set for tea and big potted plants',
  'look-coral': 'Design render of a patio with a coral wall, a teak table, two chairs and large potted plants',
  studio: 'Design render of a pink garden wall with a potting table, clay pots and leafy plants',
};
// content/depth.mjs adds a longer text, more questions and a review to a page
const area = x => { const d = depth[x.path] || {}; return { ...x, alt: alts[x.img], review: d.review || x.review, body: md(x.body + (d.text || '')), faq: faqs([...x.faq, ...(d.faq || [])]) }; };

export const areas = [
{ path: '/garden-decorator-miami', name: 'Miami', short: 'All of the City of Miami, from high balconies to shady patios.', img: 'courtyard',
  title: 'Best Garden Decorator in Miami, Florida | Patio Fronda | Areas We Serve, Neighborhoods & Prices', desc: 'A garden decorator for Miami balconies, patios, front doors and pots. See how sun, wind and salt change by neighborhood, with prices of $350 or $750.',
  h1: 'Garden decorator in Miami', lede: 'We work across Miami and nearby, and the right pot in Brickell is often the wrong one in the Grove.',
  body: `
Patio Fronda decorates balconies, patios, front doors and potted gardens in the City of Miami, and in Miami Beach, Coral Gables, Key Biscayne and South Miami. Each space costs $350 for mid-level or $750 for full garden decoration, and plants, pots and furniture are listed separately. You see a picture of your own space before you decide.

## neighborhoods | Areas we serve in Miami

Miami is small on a map and very mixed on the ground. A balcony on the bay, a patio under old trees and a yard beside a warehouse need three different plans. These pages say what we would look at first in each one.

| Neighborhood | We start with | Because |
| [Brickell](/garden-decorator-brickell) | Wind | High balconies, close to the bay |
| [Downtown Miami](/garden-decorator-downtown-miami) | Light | Towers shade each other for part of the day |
| [Edgewater](/garden-decorator-edgewater) | Salt | Towers stand right along the water |
| [Coconut Grove](/garden-decorator-coconut-grove) | Shade | Big trees over houses and patios |
| [Wynwood](/garden-decorator-wynwood) | Heat | Walls and paving hold the sun |
| [Little Havana](/garden-decorator-little-havana) | Space | Porches, side yards and shared courtyards |
| [Upper Eastside](/garden-decorator-upper-eastside) | The front of the house | Older homes with a strong style of their own |
| [Coral Way](/garden-decorator-coral-way) | Mixed light | Street trees in front, open sun behind |

## nearby | The cities next to Miami

We also work in four cities that have their own city halls and their own rules.

| City | We start with | Because |
| [Miami Beach](/garden-decorator-miami-beach) | Salt and lights | The ocean is close, and turtle season limits beachfront lighting |
| [Coral Gables](/garden-decorator-coral-gables) | The style of the house | Mediterranean homes, and a city palette for exterior colors |
| [Key Biscayne](/garden-decorator-key-biscayne) | Salt and delivery | An island with one causeway |
| [South Miami](/garden-decorator-south-miami) | Family backyards | More houses, and little salt |

## what-changes | What changes from one street to the next

### Salt

The University of Florida says plants [within about an eighth of a mile of salt water](https://gardeningsolutions.ifas.ufl.edu/plants/ornamentals/salt-tolerant-plants/) should tolerate at least some salt. That covers the bay side of the city. Our post on [plants for homes near Biscayne Bay](/blog/salt-tolerant-plants-near-the-bay) names the ones we use there. A few blocks inland the list gets much longer.

### Wind

Height matters more than distance from the sea. A tenth-floor balcony two miles inland can be windier than a walled patio near the bay. We ask for [your floor](/guides/balcony-plants-high-floors) before we ask for your favorite flower.

### Storms

Hurricane season runs from June 1 to November 30 everywhere in the city. Every plan names what comes indoors, and our [hurricane guide](/guides/hurricane-prep-patio-balcony) shows the order.

## services | Our garden decorating services in Miami

- [Balconies](/balcony-decorating-miami), [patios](/patio-decorating-miami), [front doors](/front-door-decorating-miami) and [pots](/potted-garden-design-miami)
- [Condos](/condo-garden-decorating-miami), [homes](/residential-garden-decorating-miami) and [hotels](/hotel-garden-decorating-miami)
- [Vacation rentals](/vacation-rental-garden-decorating-miami), [restaurants](/restaurant-patio-decorating-miami) and [rooftops](/rooftop-garden-decorating-miami)

We do not mow, pave, wire or dig. For that you need a landscaper or a licensed contractor, and our post on [decorators and landscapers](/blog/garden-decorator-vs-landscaper) explains who does what. If you would like to try it yourself first, begin with [our garden guides](/guides) or [the blog](/blog).
`, plants: ['seagrape', 'saw-palmetto', 'firebush', 'coontie', 'muhly-grass', 'monstera'],
  related: ['/services', '/balcony-decorating-miami', '/patio-decorating-miami', '/front-door-decorating-miami', '/potted-garden-design-miami'],
  faq: [['Do you have garden decorators near me?', 'If you live in Miami, Miami Beach, Coral Gables, Key Biscayne or South Miami, yes. We come to you, and everything starts with photos by email.'], ['Do you work outside Miami?', 'Yes. We also work in Miami Beach, Coral Gables, Key Biscayne and South Miami. If you live somewhere else, send your address with the photos and we will tell you if we can come.'], ['How much does it cost?', 'Decorating one space is $350 for mid-level or $750 for full. Plants, pots and furniture are on their own lines. The [pricing page](/pricing) shows what each one covers.'], ['My neighborhood is not on the list. Can you still help?', 'If it is in Miami, Miami Beach, Coral Gables, Key Biscayne or South Miami, yes. The list shows the places we have written about, not a limit.']] },

{ path: '/garden-decorator-brickell', name: 'Brickell', short: 'High balconies with wind, glare and strict building rules.', img: 'balcony',
  title: 'Best Garden Decorator in Brickell, Miami | Patio Fronda | Condo Balcony & Terrace Decorating Near Me', desc: 'Balcony and terrace decorating in Brickell: heavy pots, wind-tough plants and furniture that folds, planned around elevators and tower rules.',
  h1: 'Garden decorator in Brickell', lede: 'Brickell is towers. So the garden is a balcony, and the first question is the wind.',
  body: `
A Brickell balcony needs low, heavy pots, stiff leaves and furniture one person can carry indoors. Get your building’s rules before you buy anything, because weight, water and what shows from outside are often covered. We plan around all three.

## wind | Plan for the wind, not the view

Brickell is Miami’s densest neighborhood, a wall of towers along Biscayne Bay. Wind squeezes between buildings, so two balconies on the same floor can feel very different. Corner units often get the worst of it.

Before you choose plants, stand outside on an ordinary breezy day. If a paper napkin will not stay on the table, big soft leaves will not last. [Saw palmetto and muhly grass](/guides/balcony-plants-high-floors) bend instead of tearing.

### Where the pots go

Against the inside wall, never at the rail. The wall breaks the wind, the pots stay out of the view and nothing can fall. Leave the middle empty for the chair.

## glare | Glass, glare and two kinds of light

A deep balcony with a glass rail has two climates. The front edge can take hours of sun, while the back wall stays in shade all day. Look at noon, not at breakfast, and tell us what you see at both ends.

Glass towers across the street can bounce sun back at you too. If a spot feels hot when you stand in it, treat it as full sun.

## building | Before anything goes up in the elevator

- **Weight:** ask what the balcony may carry, counting wet soil.
- **Water:** ask whether pots need saucers, since drips land on a neighbor.
- **Looks:** some buildings limit colors, lights or anything seen from the street.
- **Moving in:** ask about service elevator slots and insurance papers for deliveries.

Our post on [condo balcony rules](/blog/condo-balcony-rules-miami) has a list of questions you can send to the management office.

## storms | Your storm plan is about closet space

On a high floor everything loose must [come inside](/guides/hurricane-prep-patio-balcony), plants included. So we size the garden to the space you have indoors. If you cannot store four big pots in the living room for two days, we plan three, or smaller ones on wheels.

A [narrow balcony](/blog/small-balcony-layout) usually suits [mid-level decorating at $350](/pricing). An empty terrace that needs seating and light is a full job at $750.
`, plants: ['saw-palmetto', 'muhly-grass', 'silver-buttonwood', 'seagrape', 'blanket-flower', 'cocoplum'],
  related: ['/condo-garden-decorating-miami', '/balcony-decorating-miami', '/guides/balcony-plants-high-floors', '/blog/condo-balcony-rules-miami'],
  near: ['/garden-decorator-downtown-miami', '/garden-decorator-edgewater', '/garden-decorator-coral-way'],
  faq: [['Can I have a tree on a Brickell balcony?', 'A small one in a wide, heavy pot may work, if your building allows the weight and you can bring it in before a storm. A clipped silver buttonwood gives you the same shape with less risk.'], ['Can I hang planters on the railing?', 'We do not. Anything on or over the rail can fall, and many buildings forbid it.'], ['Is salt a problem in Brickell?', 'Near the bay it can be. We pick [plants that take salt](/blog/salt-tolerant-plants-near-the-bay) for bay-facing balconies. Farther west there is more choice.']] },

{ path: '/garden-decorator-downtown-miami', name: 'Downtown Miami', short: 'Balconies and shared decks where towers decide the light.', img: 'condo',
  title: 'Best Garden Decorator in Downtown Miami | Patio Fronda | Balcony & Roof Deck Decorating Near Me', desc: 'Garden decorating in Downtown Miami for balconies, lofts, roof decks and hotel terraces, planned around tower shade, street noise and loading.',
  h1: 'Garden decorator in Downtown Miami', lede: 'Downtown, the building next door decides how much sun you get.',
  body: `
In Downtown Miami, map your light before you buy a plant. Towers can shade a balcony for most of the day and then leave it in full sun for two hours. Plants that accept both, such as coontie, saw palmetto and cocoplum, are the safe start.

## light | Make a one-day light map

This takes five minutes in total and saves the most money.

1. Take a photo of the space at 9 in the morning, at noon, at 3 and at 5.
2. Mark where direct sun touches the floor in each photo.
3. Count the hours. Six or more is full sun, two to six is part shade, and less is shade.

The sun sits lower in winter, so a building to the south can block light in December that it lets through in June. If you are planning in summer, assume winter will be darker.

## spaces | Three kinds of downtown space

### The apartment balcony

Often narrow, sometimes with one solid side wall. Put the tallest plant against that wall and keep the walkway clear. The post on [small balcony layouts](/blog/small-balcony-layout) has measurements.

### The roof or amenity deck

Shared decks belong to everyone, so the [association or manager has to agree first](/blog/condo-balcony-rules-miami). Wind is stronger up there and people move the furniture. We use fewer, bigger pots that nobody can drag, and one plant repeated.

### The hotel terrace or entrance

Luggage, wheelchairs and carts need a clear way through. Two large pots at the door say more than ten small ones. See our [hotel page](/hotel-garden-decorating-miami) for how we price several spaces, and the [pool deck guide](/guides/hotel-pool-deck-plants) for plants, pots and staff care.

## access | Getting it there

Downtown streets are busy and loading space is short. Ask your building where a van may stop, when the service elevator is free and whether the crew must sign in. We plan setup around that answer, not the other way round.

## calm | Making it feel quieter

Plants will not block traffic noise, and we will not tell you they do. What helps is where you sit. Turn the chairs toward the plants and away from the street, [keep the light low](/blog/patio-lights-without-wiring), and the space feels more private.

Plants and pots for one balcony is [mid-level, $350](/pricing). A bare terrace with seating and lights is full, $750.
`, plants: ['coontie', 'saw-palmetto', 'cocoplum', 'simpsons-stopper', 'monstera', 'muhly-grass'],
  related: ['/condo-garden-decorating-miami', '/hotel-garden-decorating-miami', '/blog/small-balcony-layout', '/blog/shade-plants-miami-patio'],
  near: ['/garden-decorator-brickell', '/garden-decorator-edgewater', '/garden-decorator-wynwood'],
  faq: [['My balcony gets no direct sun. Is it hopeless?', 'No. [Monstera and coontie accept shade](/blog/shade-plants-miami-patio), and pale pots and a lantern do the rest. Skip plants sold for flowers.'], ['Can you decorate a shared roof deck?', 'Yes, once the association or manager says yes in writing. Each area gets its own picture and price.'], ['Do you work with offices?', 'We decorate terraces and entrances the same way as for a hotel. Tell us who uses the space and when.']] },

{ path: '/garden-decorator-edgewater', name: 'Edgewater', short: 'Bayfront terraces where salt picks the plants.', img: 'condo',
  title: 'Best Garden Decorator in Edgewater, Miami | Patio Fronda | Bayfront Balcony Decorating Near Me', desc: 'Garden decorating in Edgewater, Miami: bayfront balconies and older homes, with salt-tolerant plants, rust-proof furniture and a clear storm plan.',
  h1: 'Garden decorator in Edgewater', lede: 'The bay is the best thing about an Edgewater terrace, and the hardest on its plants.',
  body: `
On an Edgewater balcony that faces Biscayne Bay, [choose for salt first](/blog/salt-tolerant-plants-near-the-bay). Seagrape, saw palmetto, silver buttonwood and cocoplum all take it well. Pick furniture that will not rust, and rinse leaves with fresh water when they look dusty with salt.

## two-sides | One neighborhood, two gardens

Residential towers stand on the east side, along the water. Older houses are found on the streets behind them. The distance between the two is a short walk, but the plan changes completely.

| | Bayfront tower | House a few blocks back |
| Main worry | Salt and wind | Sun and street views |
| Plants | Seagrape, saw palmetto, silver buttonwood | Firebush, Simpson’s stopper, coontie |
| Pots | Low, wide and heavy | A [tall matched pair at the door](/blog/front-door-pots) |
| Furniture | Folds, with no bare steel | Can stay out most of the year |

## salt | What salt does

Spray dries on the leaf and pulls water out of it, so edges turn brown and crisp. The University of Florida [suggests salt-tolerant plants](https://gardeningsolutions.ifas.ufl.edu/plants/ornamentals/salt-tolerant-plants/) within about an eighth of a mile of salt water. It also reminds coastal gardeners that these plants still need fresh water.

### Metal and fabric

Salt finds every scratch in painted steel. Teak, aluminum and quick-drying fabric last longer in this air. If you already own steel chairs, wipe them down often and keep them off the rail side.

## view | Keep the view

You are paying for the water, so do not plant in front of it. We put height at the two ends and keep the center below seat level. From the sofa indoors you then see plants, then bay, with nothing in between.

If you like seagrape, know that its big leaves drop and are slow to break down. On a balcony that means picking them up by hand. Some people do not mind, and some choose cocoplum.

## rules | Ask your building

Ask about weight, saucers, screens and [what must come in before a storm](/guides/hurricane-prep-patio-balcony). Newer towers can be strict about anything visible on the outside. Our [condo service](/condo-garden-decorating-miami) starts with that list, and [pricing](/pricing) is $350 or $750 for each space.
`, plants: ['seagrape', 'saw-palmetto', 'silver-buttonwood', 'cocoplum', 'beach-sunflower', 'blanket-flower'],
  related: ['/condo-garden-decorating-miami', '/balcony-decorating-miami', '/blog/salt-tolerant-plants-near-the-bay', '/guides/hurricane-prep-patio-balcony'],
  near: ['/garden-decorator-upper-eastside', '/garden-decorator-wynwood', '/garden-decorator-downtown-miami'],
  faq: [['Will palms work on a bayfront balcony?', 'Saw palmetto is one of the most salt-tolerant palms and stays low. Tall palms in pots catch wind and are hard to bring in.'], ['How often should I rinse the plants?', 'When you see a white film, or after a day of strong wind off the water. Do it in the morning so the leaves dry.'], ['Do you decorate the older houses too?', 'Yes. Front doors, porches and side yards are the same service as our [home decorating](/residential-garden-decorating-miami).']] },

{ path: '/garden-decorator-coconut-grove', name: 'Coconut Grove', short: 'Shady patios under big trees.', img: 'courtyard',
  title: 'Best Garden Decorator in Coconut Grove | Patio Fronda | Patio & Courtyard Decorating Near Me', desc: 'Garden decorating in Coconut Grove for shady patios, porches and courtyards: big leaves, pale pots, warm light and less fuss with fallen leaves.',
  h1: 'Garden decorator in Coconut Grove', lede: 'The Grove already has the plants. What most patios need is light, seating and less clutter.',
  body: `
Coconut Grove patios usually sit under heavy tree cover, so plan for shade. Use [big-leaved plants](/blog/shade-plants-miami-patio) such as monstera and heliconia, pale pots that stand out in the dark, and warm low lights. Skip sun lovers like muhly grass, which will not flower there.

## shade | Work with the trees you have

The Grove is known for its thick, green streets. That shade keeps a patio usable in August, and it is worth more than any umbrella. It also means less light, more moisture and a steady fall of leaves.

### Bright shade or deep shade?

Hold your hand out at noon. A soft shadow means bright shade, and most leafy plants will be happy. No shadow at all means deep shade, where the University of Florida names [cast iron plant](https://gardeningsolutions.ifas.ufl.edu/design/landscaping-for-specific-sites/shady-landscapes/) as one that copes. In a truly dark corner a bench or a lantern can do more than a plant.

## roots | Pots, because of the roots

Digging near an old tree can damage its roots, and big roots leave little room anyway. Pots avoid the problem. We stand them on small feet so the ground can breathe and water can run out.

- Leave space around the trunk instead of stacking pots against it.
- Choose pale or glazed pots, since dark ones vanish in shade.
- [Check the soil before watering](/blog/watering-potted-plants-miami). It dries slowly here.

## leaves | Plan for falling leaves

Furniture with slats sheds leaves, and deep cushions collect them. A round table wipes clean faster than a woven one. If the patio is under a fruiting tree, tell us, because the seats may need to move two feet.

## evening | The Grove at night

Shade by day means darkness by evening. A line of plug-in bulbs and three or four lanterns at floor level are enough. Our post on [patio lights without wiring](/blog/patio-lights-without-wiring) shows how to place them.

## who | Homes, cottages and townhouses

Grove homes range from small old cottages to large houses and new townhouses. Townhouse courtyards can be only a few steps wide, so one tall plant and a bench may be plenty. If you have an association, send its rules with your photos. An empty courtyard is usually [a full job at $750](/pricing), while adding plants and pots is $350.
`, plants: ['monstera', 'heliconia', 'coontie', 'saw-palmetto', 'simpsons-stopper', 'firebush'],
  related: ['/patio-decorating-miami', '/residential-garden-decorating-miami', '/blog/shade-plants-miami-patio', '/blog/patio-lights-without-wiring'],
  near: ['/garden-decorator-coral-way', '/garden-decorator-little-havana', '/garden-decorator-brickell'],
  faq: [['Can you trim my trees?', 'No. Tree work is for a licensed tree service, and Miami has rules about it. We decorate underneath.'], ['Will mosquitoes be a problem?', 'They breed in standing water, so we avoid deep saucers and pots that hold water. Tip out anything that collects rain.'], ['Is monstera safe with pets?', 'No. The ASPCA lists it as toxic to dogs and cats. Our [pet guide](/guides/pet-safe-patio-plants) has other big leaves.']] },

{ path: '/garden-decorator-wynwood', name: 'Wynwood', short: 'Hot walls, bold color and hard paving.', img: 'pots',
  title: 'Best Garden Decorator in Wynwood, Miami | Patio Fronda | Patio, Terrace & Storefront Decorating Near Me', desc: 'Garden decorating in Wynwood, Miami for patios, terraces and storefronts: big pots for hot paving, sun-loving plants and colors that hold up.',
  h1: 'Garden decorator in Wynwood', lede: 'Wynwood walls are loud already. The plants should be simple, large and tough.',
  body: `
In Wynwood, choose big pots and plants that like full sun, because walls and paving hold heat well into the evening. Keep to two or three kinds of plant and one pot color. Next to a mural, a plain group looks better than a busy one.

## heat | Hot walls and paving

Wynwood was an industrial district, and much of it is still wide walls, concrete and few trees. A pot on that ground gets sun from above and warmth from below. Small ones can dry out in a day.

### What helps

- **Size:** a [bigger pot holds more soil](/blog/pots-and-drainage) and dries more slowly.
- **Color:** pale pots stay cooler to the touch than black ones.
- **Feet:** lifting a pot an inch keeps its base off hot concrete.
- **Grouping:** pots that stand close shade one another.

## color | Choosing color next to a mural

If the wall is painted, let the wall win. Use plain clay, white or black pots and mostly green leaves. If your wall is bare gray concrete, turn it around: one bright pot color, repeated three times, does the work of a painting.

Flowers that match this place are the red and yellow ones. Blanket flower and beach sunflower both want full sun and good drainage.

## spaces | Apartments, roof decks and shopfronts

New apartments here often come with a square terrace and not much shade. Start with one tall plant to make a corner, then a low table and two seats beside it. On a roof deck, ask about weight and wind before anything else.

For a café, studio or shop, the pots have a job to do. They must leave the sidewalk clear, stay put overnight and survive a missed watering. Sidewalks are public space, so check with the City of Miami before you place anything outside your own property line.

## upkeep | Keeping it alive in summer

Rain is no guarantee. A pot beside a tall wall can stay dry through a storm because the wall blocks the rain. Push a finger into the soil in the morning and water if the top inch is dry. Our [watering post](/blog/watering-potted-plants-miami) has a simple weekly routine.

One strong group of pots is [mid-level, $350](/pricing). Seating, shade and [lights](/blog/patio-lights-without-wiring) as well makes it full, $750.
`, plants: ['blanket-flower', 'beach-sunflower', 'muhly-grass', 'saw-palmetto', 'silver-buttonwood', 'firebush'],
  related: ['/potted-garden-design-miami', '/patio-decorating-miami', '/blog/pots-and-drainage', '/blog/watering-potted-plants-miami'],
  near: ['/garden-decorator-edgewater', '/garden-decorator-upper-eastside', '/garden-decorator-little-havana'],
  faq: [['Do you paint murals?', 'No. We choose plants and pots to suit the wall you have.'], ['Will pots get stolen outside a shop?', 'A large pot full of wet soil is hard to move. Small ones should come in at night.'], ['Can plants give me shade?', 'Not much, in pots. A potted plant shades itself and the floor next to it. For seating you want an umbrella with a heavy base, and it must close and [come in before a storm](/guides/hurricane-prep-patio-balcony).']] },

{ path: '/garden-decorator-little-havana', name: 'Little Havana', short: 'Front porches, side yards and shared courtyards.', img: 'home',
  title: 'Best Garden Decorator in Little Havana | Patio Fronda | Front Porch & Patio Decorating Near Me', desc: 'Garden decorating in Little Havana for porches, side yards and shared courtyards. Pots you can move, seats for family and ideas that suit renters.',
  h1: 'Garden decorator in Little Havana', lede: 'A porch with chairs on it is the best room in the house. We help it look that way.',
  body: `
In Little Havana the space is usually a front porch, a narrow side yard or a courtyard shared with neighbors. Start with the seats, then add a few large pots around them. If you rent, choose things that stand on the floor and can leave with you.

## porch | The front porch

A porch roof changes the light. The front edge may be sunny while the wall behind stays in shade, and rain rarely reaches the pots at the back. So the front row takes sun plants, the back row takes [shade plants](/blog/shade-plants-miami-patio), and all of them need [a hand with water](/blog/watering-potted-plants-miami).

### Room for people first

Set out the chairs you really use, then see what floor is left. Keep the steps and the door clear. [Two big pots at the top of the steps](/blog/front-door-pots) frame the view without taking a seat away.

## side-yard | The narrow side yard

Many older lots have a strip of concrete along one side that ends up holding bins and hoses. It can be the coolest place on the property. Put a bench against the house wall, one tall plant at the far end to draw the eye, and a rug between them.

- Keep a clear way through, about 3 feet, for bins and bicycles.
- Leave meters, vents and air conditioning units open.
- Use plants of one kind in a row, since mixed ones look crowded here.

## courtyard | Shared courtyards

In a small apartment building the courtyard belongs to everyone, so ask the owner or manager first. Then agree on who waters. A plan with no name next to the watering can dies by August.

We suggest four large pots over twenty small ones. They need less care, they stay where you put them and they are easy to explain to the next tenant.

## old-new | Use what you have

Good clay pots, metal chairs and a table from a relative are worth keeping. New cushions and one shared color can pull old pieces together. Send photos of everything, and we will say what we would keep.

## budget | Where to spend first

Spend on two large pots before anything else. Then [a light you can switch on from indoors](/blog/patio-lights-without-wiring). Cushions come last, because the weather is hard on them. Plants and pots for one porch is [mid-level at $350](/pricing), and you can add furniture later. [Our renters’ guide](/guides/renters-patio-balcony) goes further.
`, plants: ['firebush', 'coontie', 'cocoplum', 'blanket-flower', 'simpsons-stopper', 'monstera'],
  related: ['/residential-garden-decorating-miami', '/front-door-decorating-miami', '/guides/renters-patio-balcony', '/blog/front-door-pots'],
  near: ['/garden-decorator-coral-way', '/garden-decorator-coconut-grove', '/garden-decorator-wynwood'],
  faq: [['I rent. Can you still decorate?', 'Yes. We do not drill or glue, and everything can move with you. Check your lease first, and ask the owner about shared areas.'], ['Can you use plants I already have?', 'Yes, if they are healthy. New pots around old plants often make the biggest difference.'], ['Can I put pots on the sidewalk?', 'Keep them on your own property. The sidewalk is public and people need the full width.']] },

{ path: '/garden-decorator-upper-eastside', name: 'Upper Eastside', short: 'Older homes and MiMo style that deserve the right pots.', img: 'entry',
  title: 'Best Garden Decorator in Miami’s Upper Eastside | Patio Fronda | Front Door & Patio Decorating Near Me', desc: 'Garden decorating in Miami’s Upper Eastside for historic and mid-century homes: front doors, patios and pots that suit the style of the house.',
  h1: 'Garden decorator in the Upper Eastside', lede: 'These houses already have a style. The garden should agree with it.',
  body: `
In Miami’s Upper Eastside, let the house choose the pots. A mid-century front wants simple shapes and strong leaves, while an older Mediterranean-style house suits clay and softer plants. Start at the front door, because that is where the style shows most.

## style | Match the house

The area is known for its MiMo buildings, short for Miami Modern, along Biscayne Boulevard, and for historic districts such as Bayside. That gives you a good starting point that many neighborhoods lack.

| House | Pots | Plants |
| Mid-century modern | Plain cylinders or low bowls | Saw palmetto, coontie, one of each repeated |
| Mediterranean or Mission | Aged clay, rounded | Firebush, silver buttonwood |
| Simple bungalow | A painted pair in the door color | Cocoplum, muhly grass |

### Three rules for mid-century fronts

- Use fewer things, set farther apart.
- Keep lines low and long, and let one plant stand tall.
- Skip carved urns and curly iron.

## front | The walk to the front door

Stand on the sidewalk and take one photo. If you notice the garage or the bins before the door, the pots are in the wrong place. A matched pair at the door and a light that works will usually fix it. [Our front door post](/blog/front-door-pots) explains how to size them.

## historic | If your home is in a historic district

Loose pots and furniture are not the same as building work, but rules exist for changes to protected houses. If you plan to paint, tile, fence or attach something, ask the City of Miami’s historic preservation office first. We only place things that can be lifted away again.

## bay | Closer to the bay

Streets on the east side reach Biscayne Bay. Near the water, choose [plants that accept salt](/blog/salt-tolerant-plants-near-the-bay), such as silver buttonwood and cocoplum. A few blocks west you can add firebush and Simpson’s stopper, which bring birds and butterflies.

## back | The patio behind

Back patios here are often big enough for a real table. Decide whether it is for dinner or for lounging, since doing both badly is the usual result. We plan one main group and leave open floor around it.

A front door on its own is normally [mid-level, $350](/pricing). The front and the back are two spaces with two prices, and you can do them a season apart.
`, plants: ['saw-palmetto', 'coontie', 'silver-buttonwood', 'cocoplum', 'firebush', 'simpsons-stopper'],
  related: ['/front-door-decorating-miami', '/residential-garden-decorating-miami', '/patio-decorating-miami', '/blog/front-door-pots'],
  near: ['/garden-decorator-edgewater', '/garden-decorator-wynwood', '/garden-decorator-coral-way'],
  faq: [['Do you know what suits a MiMo house?', 'We work from the shapes that are there: straight lines, plain pots and one bold plant. The picture lets you judge before you pay.'], ['Will you change the front yard?', 'No. We decorate with pots, plants, furniture and lights. Beds, lawns and paving are [for a landscaper](/blog/garden-decorator-vs-landscaper).'], ['Which plants bring butterflies?', 'Firebush draws butterflies and hummingbirds, and coontie is the host plant of the atala butterfly. Coontie is [toxic to pets](/guides/pet-safe-patio-plants), so tell us if you have any.']] },

{ path: '/garden-decorator-coral-way', name: 'Coral Way', short: 'Family homes with shade in front and sun behind.', img: 'home',
  title: 'Best Garden Decorator in Coral Way, Miami | Patio Fronda | Patio & Front Porch Decorating Near Me', desc: 'Garden decorating in Coral Way, Miami for family homes: shady fronts, sunny back patios, kid-friendly layouts and pots that suit older houses.',
  h1: 'Garden decorator in Coral Way', lede: 'Many homes here have two gardens: a shady front and a back patio in full sun.',
  body: `
For a Coral Way house, plan the front and the back separately. Street trees can keep the front in shade while the patio behind sits in open sun. Use coontie and [leafy plants in front](/blog/shade-plants-miami-patio), sun lovers at the back, and pick one pot color so both look related.

## trees | Living near the banyans

Coral Way is known for the banyans in the middle of the road, planted as part of a 1929 beautification program. The streets around it mix 1920s bungalows, Mission and Art Deco houses and plain postwar homes. Some fronts are deeply shaded, and the one across the street may be bright all afternoon.

So we do not guess from the address. Send a photo of the front at noon and one of the back at the same hour. Those two pictures decide most of the plant list.

## front | A shady front

Flowers will disappoint you here, and leaves will not. Coontie makes a neat mound beside the steps, and Simpson’s stopper copes with part shade. [Pale pots](/blog/front-door-pots) lift a dark porch more than any flower.

## back | A sunny back patio

Give the back one job. For most families that is eating outside, so the table comes first.

1. Put the table where the shade falls at the time you eat.
2. Leave about 3 feet behind each chair.
3. Place the tall pots in the corners, not along the walkway.
4. Keep one open patch of floor for children.

### With children and pets

Tell us who uses the patio. Coontie seeds are dangerous for dogs and cats, so with pets we leave it out. We also keep heavy pots low and wide so they are hard to pull over. The [pet guide](/guides/pet-safe-patio-plants) lists plants the ASPCA calls non-toxic.

## style | Suiting an older house

A bungalow has small, warm details, and huge modern planters can overpower them. Clay, painted wood and a bench under the window look right. An Art Deco front can take bolder shapes and one strong color.

## steps | Do it in two rounds

You do not need both sides finished at once. Many people see the front every day and use the back on weekends. Start with the one that bothers you more, live with it for a month, then plan the other. Our [guide for beginners](/guides/first-time-garden-decorating) works the same way, one space at a time. Each space is [$350 or $750](/pricing), with its own picture and list.
`, plants: ['coontie', 'simpsons-stopper', 'firebush', 'cocoplum', 'muhly-grass', 'heliconia'],
  related: ['/residential-garden-decorating-miami', '/patio-decorating-miami', '/front-door-decorating-miami', '/guides/pet-safe-patio-plants'],
  near: ['/garden-decorator-coconut-grove', '/garden-decorator-little-havana', '/garden-decorator-upper-eastside'],
  faq: [['Is the front and back one price?', 'No, they are two spaces. You get a picture and a price for each, and can say yes to one.'], ['Can pots go near a big tree?', 'Yes, on feet and away from the trunk. Pots avoid digging into roots.'], ['Do you look after the garden later?', 'We leave a care page and a storm page. We do not offer weekly maintenance.']] },
...cities].map(area);
