// Buyer questions (/questions). Every title is a question people really type. quick is the short answer, keys are the takeaways.
// Text uses the same light markup as areas.mjs. A claim that is not our own price or way of working needs a source.
const G = 'https://gardeningsolutions.ifas.ufl.edu', A = 'https://ask.ifas.ufl.edu/publication', B = 'https://blogs.ifas.ufl.edu', FL = 'https://www.flsenate.gov/Laws/Statutes/2025';
export const S = {
  calendar: ['UF/IFAS: South Florida gardening calendar', A + '/EP452'],
  design: ['UF/IFAS: Basic principles of landscape design', A + '/MG086'],
  southplants: ['UF/IFAS: Low-maintenance landscape plants for South Florida', A + '/EP107'],
  invasive: ['UF/IFAS: Alternatives to invasive plants in South Florida', A + '/EP483'],
  assess: ['UF/IFAS: Assessment of non-native plants', 'https://assessment.ifas.ufl.edu/'],
  petunia: ['UF/IFAS: Mexican petunia', G + '/care/weeds-and-invasive-plants/mexican-petunia/'],
  hidden: ['UF/IFAS Orange County: Invasive houseplants', B + '/orangeco/2025/08/11/floridas-hidden-invaders-2/'],
  indoor: ['UF/IFAS: Caring for houseplants', G + '/plants/houseplants/houseplant-care/'],
  clusia: ['UF/IFAS: Pitch apple (Clusia rosea)', A + '/ST172'],
  podo: ['UF/IFAS Charlotte County: The multipurpose podocarpus', B + '/charlotteco/2022/11/17/the-multipurpose-podocarpus/'],
  pygmy: ['UF/IFAS Charlotte County: Pygmy date palm', B + '/charlotteco/2022/12/09/small-palm-big-impact/'],
  fanpalm: ['UF/IFAS: European fan palm', G + '/plants/trees-and-shrubs/palms-and-cycads/european-fan-palm/'],
  xmaspalm: ['UF/IFAS: Christmas palm', G + '/plants/trees-and-shrubs/palms-and-cycads/christmas-palm/'],
  vegpots: ['UF/IFAS: Growing vegetables in containers', G + '/design/types-of-gardens/growing-vegetables-in-containers/'],
  herbs: ['UF/IFAS: Herbs in the Florida garden', G + '/plants/edibles/vegetables/herbs/'],
  basil: ['UF/IFAS: Basil', G + '/plants/edibles/vegetables/basil/'],
  mosq: ['UF/IFAS: Mosquitoes', G + '/care/pests-and-diseases/pests/mosquitoes/'],
  iguana: ['UF/IFAS: Iguanas as garden pests', G + '/care/pests-and-diseases/pests/management/iguanas/'],
  boug: ['UF/IFAS: Bougainvillea', G + '/plants/ornamentals/bougainvillea/'],
  crown: ['UF/IFAS: Crown of thorns', G + '/plants/ornamentals/crown-of-thorns/'],
  pentas: ['UF/IFAS: Pentas', G + '/plants/ornamentals/pentas/'],
  coleus: ['UF/IFAS: Coleus', G + '/plants/ornamentals/coleus/'],
  vacation: ['UF/IFAS: Vacation plant care', G + '/design/outdoor-living/vacation-plant-care/'],
  outdoor: ['UF/IFAS: Outdoor living spaces', G + '/design/outdoor-living/outdoor-living-spaces/'],
  curb: ['UF/IFAS: Curb appeal', G + '/design/outdoor-living/curb-appeal/'],
  fountain: ['UF/IFAS: Fountains', G + '/design/outdoor-living/fountains/'],
  container: ['UF/IFAS: Container gardening', G + '/design/types-of-gardens/container-gardening/'],
  tea: ['AECOM Hunt: Stainless steel tea staining (PDF)', 'https://aecom.com/wp-content/uploads/documents/hunt-quality/bulletins/Bulletins101026/Issue_68_051300_SS_Tea_Staining_081626.pdf'],
  unlv: ['UNLV: Artificial turf surface temperatures', 'https://www.unlv.edu/news/release/study-finds-artificial-turf-may-be-too-hot-summer-use'],
  psu: ['Penn State: Synthetic turf temperature', 'https://plantscience.psu.edu/research/centers/ssrc/research/infill/temperature-and-color'],
  hoaItems: ['Florida Statutes 720.3045: Items on a parcel', FL + '/720.3045'],
  hoaClauses: ['Florida Statutes 720.3075: Prohibited clauses', FL + '/720.3075'],
  pool: ['Florida Statutes 515.29: Pool barriers', 'https://m.flsenate.gov/statutes/515.29'],
  grill: ['St. Johns County: Grills at apartments and condos', 'https://www.sjcfl.us/grills-apartments-condos/'],
  gibmp: ['UF/IFAS: Green Industries training and the state certificate', 'https://ffl.ifas.ufl.edu/ffl-and-you/gi-bmp-program'],
  fert: ['UF/IFAS Miami-Dade: Fertilizer ordinance', B + '/miamidadeco/2021/05/05/miami-dade-county-has-a-new-fertilizer-ordinance/'],
  rain: ['National Weather Service Miami: Rainy season (PDF)', 'https://www.weather.gov/media/mfl/news/RainySeason2023.pdf'],
  nar: ['National Association of Realtors: 2025 Profile of Home Staging (PDF)', 'https://www.nar.realtor/sites/default/files/2025-05/2025-profile-of-home-staging-05-06-2025.pdf'],
  route: ['U.S. Access Board: Accessible routes', 'https://www.access-board.gov/ada/guides/chapter-4-accessible-routes/'],
  cafe: ['City of Miami: Sidewalk cafe permit', 'https://www.miami.gov/Permits-Construction/Permit-Catalog/Sidewalk-Cafe-Permit'],
  roof: ['U.S. EPA: Green roofs', 'https://www.epa.gov/heatislands/using-green-roofs-reduce-heat-islands'],
};

export const questions = [
{ path: '/questions/cost-to-decorate-a-balcony-miami', img: 'balcony', title: 'How Much Does It Cost to Decorate a Balcony in Miami?', desc: 'Decorating a Miami balcony costs $350 or $750 in studio fees at Patio Fronda, plus what you buy. See what to spend on first and where to save.',
  h1: 'How much does it cost to decorate a balcony in Miami?', lede: 'A fixed fee, plus a shopping list you control.',
  quick: 'Our fee is $350 for a mid-level balcony or $750 for a full one. What you buy comes on top, and that part depends mostly on how many large pots and chairs you choose, not on the size of the floor.',
  keys: ['Two amounts make the total: the studio fee and your purchases.', 'Big pots and seating take most of a shopping budget. Small plants rarely do.', 'Set a ceiling before anyone picks a chair.', 'Owning a usable table or sofa can move you from full to mid-level.'],
  body: `
## moves | What moves the total up or down

| On your list | Pushes it up | Keeps it down |
| Containers | Glazed or stone, one very tall | Light resin in two matching sizes |
| Greenery | Full-grown palms on day one | Younger plants with room to grow |
| Seating | A sofa for four | Two folding chairs |
| Lighting | Many separate lanterns | One battery string and one lamp |

Notice that floor area is missing. A long, thin ledge may need fewer things than a square one half its length.

## order | Spend in this order

1. The seat you will use every week.
2. One tall plant in a container heavy enough to stay put.
3. Two medium companions beside it.
4. A light for after dinner.
5. Cushions and a rug, last, because they are the easiest to add later.

Stop when the money stops. After step three you already have a place to sit with something green next to it.

## fee | Which fee fits a balcony?

Pick **$350** when the furniture is staying and the corners look bare. Pick **$750** when you are starting with an empty slab and want the table, fabrics and lamps chosen together. [The pricing page](/pricing) lists every item in each one.

## hidden | Small costs people forget

- Saucers, if your building does not let water drip.
- Potting mix, which is sold by the bag and disappears fast in a tall planter.
- Delivery slots and elevator bookings, which [some associations charge for](/blog/condo-balcony-rules-miami).
- Replacing a plant that was wrong for the wind. [Choosing for height](/guides/balcony-plants-high-floors) avoids most of that.`,
  related: ['/balcony-decorating-miami', '/pricing', '/blog/garden-decorator-cost-miami', '/guides/decorate-a-garden-on-a-budget', '/blog/small-balcony-layout'], sources: [],
  faq: [['Is there a charge for the first picture?', 'No. The design of your own balcony comes first, and saying no costs you nothing.'], ['Can I give you a fixed shopping limit?', 'Yes, please do. We build the list to fit under it and show you what we left out.']] },

{ path: '/questions/how-to-hire-a-garden-decorator-miami', img: 'studio', title: 'How Do I Hire a Garden Decorator in Miami?', desc: 'Ten minutes of questions before you hire a garden decorator in Miami: what to ask, what a clear quote shows, and which answers should worry you.',
  h1: 'How do I hire a garden decorator in Miami?', lede: 'Ask to see the plan, the list and the leaving date.',
  quick: 'Shortlist two or three people, send each one the same photos, and compare what comes back. The best sign is a written quote that separates labor from goods. The worst is a deposit request before you have seen a drawing.',
  keys: ['Send identical photos and measurements to everyone.', 'Ask for labor and goods on separate lines.', 'Anyone who fertilizes for a living in Florida needs a state certificate.', 'A homeowners’ association cannot refuse your worker only because they are not on its preferred list.'],
  body: `
## send | What to send first

Four photos will do: one from the door, one from the far corner, one of the view and one of the floor. Add the length and width, the hours of direct sun, your floor number and what you would like to do out there. "Breakfast for two" is more useful than "tropical".

## worth-asking | Questions worth asking

| Ask this | A good answer sounds like | Be careful if |
| What will I see before I pay? | A drawing of my own space | Only photos of other people’s |
| Who buys the pots? | You approve each one with its price | One round sum for "materials" |
| What happens to these plants in August? | A specific answer about heat and rain | "They are all easy" |
| What comes inside before a hurricane? | A list, and who carries it | Silence |
| Do you dig, wire or plumb? | A clear no, or the license for it | "We do everything" |

Real past jobs matter as well. Ask any studio, ours included, for photos of finished work and somebody you can call.

## license | Does a decorator need a license?

Placing pots and chairs is decorating. Other jobs near it are regulated. Florida requires [commercial fertilizer applicators](https://ffl.ifas.ufl.edu/ffl-and-you/gi-bmp-program) to hold a state certificate, and wiring or gas lines belong to licensed trades. So the right question is what the person plans to do, and whether that part needs paperwork.

## association | If you live under an association

Florida law says a homeowners’ association may not keep your contractor out [solely because they are missing from a preferred vendor list](https://www.flsenate.gov/Laws/Statutes/2025/720.3075). That law covers homeowners’ associations. Condominiums follow a different chapter, so check with your building’s office.

This is general information, not legal advice.`,
  related: ['/questions/gardener-or-garden-decorator-miami', '/blog/garden-decorator-vs-landscaper', '/garden-decorator-miami', '/founder', '/pricing'], sources: ['gibmp', 'hoaClauses'],
  faq: [['How many quotes should I get?', 'Two or three. More than that and the replies start to blur together.'], ['Should I pay everything up front?', 'We would not advise it with anyone. Agree in writing which payment follows which step.']] },

{ path: '/questions/gardener-or-garden-decorator-miami', img: 'home', title: 'Do I Need a Gardener or a Garden Decorator in Miami?', desc: 'Looking for gardeners in Miami? See which jobs belong to a gardener, which to a garden decorator, and what Miami-Dade requires of paid fertilizing.',
  h1: 'Do I need a gardener or a garden decorator in Miami?', lede: 'One keeps things alive every week. The other decides what goes where.',
  quick: 'Hire a gardener for work that repeats: mowing, pruning, weeding and feeding. Hire a garden decorator once, when the space needs a plan, containers, furniture and light. Many homes want the decorator first and the gardener afterward.',
  keys: ['Repeating care is a gardener’s job.', 'A one-time change in how the place looks is a decorator’s.', 'Patio Fronda decorates and does not offer weekly maintenance.', 'In Miami-Dade, people paid to fertilize must complete UF/IFAS training.'],
  body: `
## which | Match the job to the person

| You want | Call |
| The lawn cut every other week | Gardener |
| A hedge trimmed and the clippings removed | Gardener |
| An empty terrace turned into a place to eat | Garden decorator |
| Four tired planters replaced by one good group | Garden decorator |
| A leaning tree looked at | Certified arborist |
| A new patio slab or a sprinkler line | Landscaper or licensed contractor |

## hire | Checking a gardener in Miami

Ask who will actually come, how often, and what is included when it rains all week. Then ask about fertilizer, because the county has firm rules:

- Paid applicators must complete [six hours of UF/IFAS training](https://blogs.ifas.ufl.edu/miamidadeco/2021/05/05/miami-dade-county-has-a-new-fertilizer-ordinance/) before getting or renewing a local business tax certificate.
- Nitrogen and phosphorus are banned from May 15 to October 31.
- Nothing may be spread within 20 feet of the water.

Somebody who works here all year will know those dates without looking them up.

## both | Using both without paying twice

Let the decorator go first. Once the pots are placed, hand the gardener a single page that names every plant and says how much water it takes. We write that page for each job, so whoever does the weekly round is not guessing.

If you have no lawn or hedge, you may never need the second person. A [short watering routine](/blog/watering-potted-plants-miami) covers most balconies.`,
  related: ['/residential-garden-decorating-miami', '/blog/garden-decorator-vs-landscaper', '/questions/how-to-hire-a-garden-decorator-miami', '/blog/watering-potted-plants-miami'], sources: ['fert', 'gibmp'],
  faq: [['Does Patio Fronda do garden maintenance?', 'No. We plan, plant and set up, then leave you a care page that you or a gardener can follow.'], ['Can my gardener plant the pots you choose?', 'Yes, if you prefer. Tell us at the start so the plan shows which plant goes in which container.']] },

{ path: '/questions/can-hoa-stop-pots-front-yard-florida', img: 'entry', title: 'Can My HOA Stop Me From Putting Pots Out Front in Florida?', desc: 'What Florida law says about HOAs, pots and patio items: hidden areas are protected, the street side usually is not. With links to the statutes.',
  h1: 'Can my HOA stop me from putting pots out front in Florida?', lede: 'The street side, often yes. The hidden side, usually no.',
  quick: 'A Florida homeowners’ association can usually set rules for what people see from the street. It may not restrict items on your parcel that are out of view from the front, a neighboring lot, a common area or a community golf course.',
  keys: ['Visibility decides it. Stand on the sidewalk and look.', 'Section 720.3045 protects items that cannot be seen from outside.', 'Associations cannot ban Florida-friendly landscaping.', 'Condos are covered by other law, so these sections do not settle a balcony dispute.'],
  body: `
## law | What the two statutes say

**Section 720.3045** stops an association from restricting [items that are not visible](https://www.flsenate.gov/Laws/Statutes/2025/720.3045) from the parcel’s frontage or from a next-door parcel, common area or community golf course. It names artificial turf, vegetable gardens and clotheslines among the examples. City and county law still apply.

**Section 720.3075** says association documents may not [prohibit Florida-friendly landscaping](https://www.flsenate.gov/Laws/Statutes/2025/720.3075). That is a defined term about saving water and preventing pollution. It is not a pass for any planter you like.

| Where it stands | Seen from outside? | Can the HOA have a say? |
| Beside the front door | Yes | Usually |
| Behind a solid gate | No | Generally not |
| Side yard facing a neighbor | Yes, from the next lot | Usually |
| Walled rear patio | No | Generally not |

## approve | How to get a yes for the front

1. Read the architectural rules and copy the line about planters.
2. Send one picture that shows size, color and position.
3. Offer a number: "two pots, 24 inches wide, dark green".
4. Ask for the answer in writing and keep it.

A committee can approve a drawing much more easily than an idea.

## quiet | Choices that rarely cause trouble

Match the container to a color already on the house. Keep the pair symmetrical and clear of the path. UF/IFAS suggests [low, compact plants](https://gardeningsolutions.ifas.ufl.edu/design/outdoor-living/curb-appeal/) by an entry that hold their shape and leave the door in full view.

We are decorators, not lawyers. For a real dispute, speak to a Florida attorney.`,
  related: ['/front-door-decorating-miami', '/blog/front-door-pots', '/blog/condo-balcony-rules-miami', '/residential-garden-decorating-miami'], sources: ['hoaItems', 'hoaClauses', 'curb'],
  faq: [['Does this apply to my condo balcony?', 'No. Chapter 720 is about homeowners’ associations. Condominiums have their own chapter and their own documents.'], ['Can you prepare the picture for my committee?', 'Yes. The design you receive shows size, color and position, so you can forward it as it is.']] },

{ path: '/questions/best-palm-for-a-pot-miami', img: 'courtyard', title: 'What Is the Best Palm to Grow in a Pot in Miami?', desc: 'Five palms compared for pots on a Miami patio: height, light, spines and salt, using University of Florida data. Plus one common palm to skip.',
  h1: 'What is the best palm to grow in a pot in Miami?', lede: 'It depends on the light, and on who walks past it.',
  quick: 'For a shady patio, choose a lady palm. For sun away from the bay, a European fan palm is slow and sculptural. The popular pygmy date palm works in a container too, but its three-inch spines do not belong next to a chair.',
  keys: ['Lady palm for shade, European fan palm for sun.', 'Neither the pygmy date nor the European fan palm tolerates salt.', 'Slow growers stay in the same pot for longer.', 'Bamboo palm is listed as invasive in Florida, so leave it out.'],
  body: `
## compare | Five palms side by side

| Palm | Final height | Light | Watch out for |
| Lady palm | 4 to 12 feet | Part to full shade | Slow, so buy the size you want |
| Cat palm | 3 to 8 feet | Sun to part shade | Spreads into a mound |
| European fan palm | 8 to 15 feet | Sun | [Not salt tolerant](https://gardeningsolutions.ifas.ufl.edu/plants/trees-and-shrubs/palms-and-cycads/european-fan-palm/) |
| Pygmy date palm | About 12 feet | Sun, some shade | [Sharp three-inch spines](https://blogs.ifas.ufl.edu/charlotteco/2022/12/09/small-palm-big-impact/) |
| Christmas palm | Up to 25 feet | Sun | Quick at first, so it outgrows a pot |

Heights are for palms in the ground, from UF/IFAS. A container holds them back.

## bay | What if I am close to the water?

Then a palm in a pot may be the wrong idea. Two of the five above dislike salt, and tall fronds catch the wind. [Seagrape and silver buttonwood](/blog/salt-tolerant-plants-near-the-bay) give you height and cope with the air near Biscayne Bay.

## plant | Potting one so it stays upright

Choose a container that is wide at the base. Set the palm at the same depth it had in the nursery, fill with potting mix, and water until it runs out underneath. Tie nothing to the trunk. If the pot rocks when you push it, it needs to be heavier, not deeper.

## skip | The one we would skip

Bamboo palm (Chamaedorea seifrizii) turns up in many shops. UF/IFAS marks it as [a listed invasive in its South Florida plant guide](https://ask.ifas.ufl.edu/publication/EP107). Lady palm and cat palm give a similar soft screen without that problem.`,
  plants: ['seagrape', 'silver-buttonwood', 'saw-palmetto', 'coontie'], related: ['/potted-garden-design-miami', '/patio-decorating-miami', '/blog/pots-and-drainage', '/questions/privacy-plants-in-pots-miami', '/blog/shade-plants-miami-patio'], sources: ['southplants', 'fanpalm', 'pygmy', 'xmaspalm'],
  faq: [['Can a potted palm stay out in a hurricane?', 'No. Lay it down in a sheltered place or bring it in. A tall crown on a small base tips easily.'], ['Do potted palms need special food?', 'UF/IFAS recommends an 8-2-12-4 palm fertilizer for pygmy dates. Miami-Dade bans nitrogen and phosphorus from May 15 to October 31, so plan the feeds around that.']] },

{ path: '/questions/privacy-plants-in-pots-miami', img: 'condo', title: 'What Can I Plant in Pots for Privacy in Miami?', desc: 'Plants that make a green screen in pots on a Miami patio or balcony, how many you need, and why a full-width hedge is usually a mistake.',
  h1: 'What can I plant in pots for privacy in Miami?', lede: 'Hide the one window that bothers you, not the whole view.',
  quick: 'Pitch apple (clusia), podocarpus and cocoplum all make a dense screen in long planters. You rarely need a full wall of green. Sit down, find the sight line that bothers you, and block only that.',
  keys: ['Measure from your chair, not standing up.', 'Clusia and most podocarpus handle salt and dry spells once settled.', 'Long troughs give roots more room than a row of round pots.', 'On high floors a solid screen acts like a sail.'],
  body: `
## sit | Start in the chair

Sit where you normally sit and ask someone to hold a broom upright at the edge. Move it until the neighbor’s window disappears. That spot, often less than three feet wide, is where the tallest plant goes.

## pick | Three plants that do it

| Plant | Leaves | Sun | Good to know |
| [Pitch apple](https://ask.ifas.ufl.edu/publication/ST172) | Broad, thick, dark | Full sun to part shade | Florida native. Its fruit is poisonous |
| [Podocarpus](https://blogs.ifas.ufl.edu/charlotteco/2022/11/17/the-multipurpose-podocarpus/) | Fine and soft | Best in full sun | The ‘Pringles’ type stays 3 to 5 feet tall |
| [Cocoplum](https://gardeningsolutions.ifas.ufl.edu/plants/trees-and-shrubs/shrubs/cocoplum/) | Small, round, glossy | Sun or part shade | Florida native, easy to clip |

Pitch apple is a tree that can reach 25 feet in the ground, so plan to clip it. Podocarpus is slower and dislikes wet roots.

## space | How close together?

For a formal podocarpus hedge in the ground, UF/IFAS spaces medium plants two to four feet apart. In a trough you can go tighter for a quicker result, then remove every other one as they fill out.

## without | Privacy without a hedge

- A climbing vine on a freestanding trellis covers more height with less soil.
- Two tall plants with a gap between them blur a view and still let the breeze through.
- Turning the seats by 45 degrees costs nothing and sometimes solves it.

Check [your building’s rules](/blog/condo-balcony-rules-miami) before adding a screen, since many limit anything that can be seen above the railing.`,
  plants: ['cocoplum', 'silver-buttonwood', 'seagrape', 'simpsons-stopper'], related: ['/condo-garden-decorating-miami', '/guides/balcony-plants-high-floors', '/questions/best-palm-for-a-pot-miami', '/garden-decorator-brickell'], sources: ['clusia', 'podo', ['UF/IFAS: Cocoplum', G + '/plants/trees-and-shrubs/shrubs/cocoplum/']],
  faq: [['How tall should the screen be?', 'Seated eye level is around four feet, so a plant and pot that reach five or six feet together are enough on most patios.'], ['Is clusia safe with children and pets?', 'Its fruit is poisonous, according to UF/IFAS. With a toddler or a dog that chews, choose another plant.']] },

{ path: '/questions/houseplants-outside-miami', img: 'pots', title: 'Can I Keep Houseplants Outside in Miami?', desc: 'Yes, in pots and shade. Which houseplants can live outside in Miami, which turn invasive in the ground, and how to move them without scorched leaves.',
  h1: 'Can I keep houseplants outside in Miami?', lede: 'Yes, if they stay in their pots and out of the midday sun.',
  quick: 'Miami is warm enough for most houseplants to live on a shaded patio. Keep them in containers. Several favorites, including pothos, monstera, snake plant and spider plant, can take over once they root in Florida soil.',
  keys: ['Shade first. Indoor leaves burn in direct sun.', 'Never plant pothos, monstera or snake plant in the ground here.', 'Bring them in when a night drops below 50 degrees.', 'All of the invasive ones listed by UF/IFAS are toxic to pets.'],
  body: `
## move | Moving them out in two weeks

A plant that grew behind glass has never met real sunlight. Give it time:

1. Days one to four: deep shade, against a wall.
2. Days five to nine: bright shade, with sky above but no direct rays.
3. Days ten to fourteen: an hour of early sun, if the plant likes sun at all.

Pale or brown patches mean it moved too fast. Go back one step and leave the damaged leaves until new ones appear.

## escape | The ones that escape

UF/IFAS Extension in Orange County warns about [houseplants that become invasive](https://blogs.ifas.ufl.edu/orangeco/2025/08/11/floridas-hidden-invaders-2/) when they are planted outdoors, and advises keeping them inside.

| Plant | How it spreads | What to do |
| Golden pothos | Climbs and smothers trees | Hanging basket, never beside soil |
| Monstera | Climbs trunks with aerial roots | Container on a paved floor |
| Snake plant | Regrows from any piece | Bin the trimmings, do not compost |
| Spider plant | Runners root by themselves | Snip off the babies |

If your patio opens onto a planting bed or a natural area, leave these four indoors.

## better | Shade plants that are happier outside

[Cast iron plant](/blog/shade-plants-miami-patio), bromeliads and ferns look just as lush and suit life outdoors. Many bromeliads hold water in the center, so [rinse them often](/questions/mosquitoes-on-patio-miami) to keep mosquitoes away.

## cold | What about a cold night?

UF/IFAS says long spells below 50 degrees can damage houseplants for good. Miami gets few of those. When one is forecast, group the pots by the door and carry them in at sunset.`,
  related: ['/blog/shade-plants-miami-patio', '/guides/pet-safe-patio-plants', '/questions/plants-not-to-buy-miami', '/questions/mosquitoes-on-patio-miami'], sources: ['hidden', 'indoor'],
  faq: [['Do outdoor houseplants need more water?', 'Usually, yes. Moving air and warmth dry a pot faster than an air-conditioned room does. Check the soil with a finger.'], ['Will they bring insects back indoors?', 'They might. Rinse the leaves, look underneath them and keep the plant apart from the others for a week.']] },

{ path: '/questions/artificial-grass-too-hot-miami', img: 'walk', title: 'Is Artificial Grass Too Hot for a Miami Patio?', desc: 'Artificial grass in full sun gets far hotter than real grass. See the measured temperatures, when it still works, and three cooler floors for a patio.',
  h1: 'Is artificial grass too hot for a Miami patio?', lede: 'In full afternoon sun, usually. In shade, it can be fine.',
  quick: 'In direct sun, artificial grass becomes much hotter than living grass. A Nevada study measured a peak difference of about 69 degrees Fahrenheit. In deep shade the problem mostly goes away, so where it lies matters more than which brand you buy.',
  keys: ['Researchers recorded turf as hot as 169 degrees.', 'Spraying water helps, but only for a while.', 'Bare feet and dog paws notice first.', 'For a sunny balcony, a pale outdoor rug is a simpler answer.'],
  body: `
## numbers | What researchers measured

| Study | Result |
| [UNLV and the Desert Research Institute](https://www.unlv.edu/news/release/study-finds-artificial-turf-may-be-too-hot-summer-use), Las Vegas | Green turf peaked about 69°F above irrigated grass and reached 169°F |
| [Brigham Young University, cited by Penn State](https://plantscience.psu.edu/research/centers/ssrc/research/infill/temperature-and-color) | Infill turf hit about 199°F on a day when the air was 99°F |

Both looked at sports-type surfaces in dry western climates, so your patio will not match those figures exactly. The cause is the same, though: the fibers soak up sunlight and cannot cool themselves the way a living leaf does.

## test | Try it before you buy

Ask for a sample tile. Lay it where the rug would go at two in the afternoon, wait half an hour, and put the back of your hand on it for five seconds. If you pull away, you have your answer for nothing.

## where | Where it does make sense

- Under a roof or a deep overhang.
- On a north-facing balcony that never sees direct rays.
- On a small strip that nobody walks on without shoes.

Check drainage too. Water that sits beneath a mat goes stale, and [pots standing on it](/blog/pots-and-drainage) stay wet at the bottom.

## instead | Cooler ways to soften a floor

**A light outdoor rug** can be lifted, rinsed and replaced. **Wood deck tiles** clip together over concrete and leave a gap for rain. **Leaving the floor alone** and adding [one strong group of plants](/potted-garden-design-miami) often fixes a bare look for less.

Does an HOA get a vote? Florida law names artificial turf among the items it [cannot restrict where nobody outside can see them](/questions/can-hoa-stop-pots-front-yard-florida).`,
  related: ['/patio-decorating-miami', '/balcony-decorating-miami', '/guides/pet-safe-patio-plants', '/questions/patio-furniture-salt-air-miami'], sources: ['unlv', 'psu', 'hoaItems'],
  faq: [['Does watering cool artificial grass?', 'For a time. Penn State found that irrigated plots stayed cooler than dry ones over the three hours it measured.'], ['Do you install artificial grass?', 'No. We decorate with rugs, pots, furniture and lights that can be moved.']] },

{ path: '/questions/keep-iguanas-away-from-potted-plants', img: 'look-coral', title: 'How Do I Keep Iguanas Away From My Potted Plants?', desc: 'What iguanas eat, what they leave alone, and how to protect pots on a Miami patio without harming anything. Based on University of Florida advice.',
  h1: 'How do I keep iguanas away from my potted plants?', lede: 'Stop serving their favorite food.',
  quick: 'Remove the plants they love, such as hibiscus, roses and pink pentas, and replace them with thick, tough leaves. Protect anything you will not give up with a cage. Never feed an iguana, because that brings more of them.',
  keys: ['Hibiscus, roses, pink pentas and leafy greens attract them.', 'Tough, thick-leaved plants are eaten far less.', 'A wire cage beats every spray.', 'A quick rinse with the hose sends off one that is sunbathing.'],
  body: `
## menu | What is on the menu?

The University of Florida lists [what draws iguanas in and what they avoid](https://gardeningsolutions.ifas.ufl.edu/care/pests-and-diseases/pests/management/iguanas/).

| They come for | They tend to leave |
| Hibiscus | Milkweed |
| Roses | Citrus |
| Pink pentas | Oleander |
| Squash, melons and greens | Tough, thick leaves in general |

Oleander is on that list for a reason: it is [poisonous to people and pets](/guides/pet-safe-patio-plants). We do not use it around homes. [Seagrape](/potted-garden-design-miami) and saw palmetto have the leathery sort of leaf that UF/IFAS describes.

## week | A one-week plan

**Today:** move the chewed pots indoors or up high, so the easy meal is gone.

**Tomorrow:** wash away the droppings with gloves on. They can carry salmonella.

**By the weekend:** put a cylinder of garden wire around each plant you are keeping. Paint it black and it almost vanishes.

**Next week:** swap the worst victim for something leathery.

## scare | Do noises and sprays work?

Partly. UF/IFAS mentions a hose, loud noises and wind chimes for driving off loiterers. Lizards get used to things, so treat these as extra help and rely on the cage and the plant list.

## law | What you may not do

Iguanas are not protected as wildlife in Florida, but anti-cruelty law still covers them, and it is illegal to release a captured one. If they are digging under a wall or seawall, call a licensed trapper instead of handling it yourself.`,
  plants: ['seagrape', 'saw-palmetto', 'silver-buttonwood', 'coontie'], related: ['/potted-garden-design-miami', '/garden-decorator-upper-eastside', '/guides/pet-safe-patio-plants', '/questions/flowers-that-bloom-all-year-miami-pots'], sources: ['iguana'],
  faq: [['Can iguanas reach my balcony?', 'They climb well, so a low balcony beside a tree or a wall is within reach. Higher floors with no branches nearby have less to worry about.'], ['Are iguanas dangerous?', 'They normally ignore people. A cornered adult may bite, scratch or whip its tail, so give it a way out.']] },

{ path: '/questions/mosquitoes-on-patio-miami', img: 'courtyard', title: 'How Do I Get Rid of Mosquitoes on My Patio in Miami?', desc: 'Find and empty the water mosquitoes breed in on a Miami patio. A ten-minute weekly check for saucers, bromeliads and fountains, from UF/IFAS advice.',
  h1: 'How do I get rid of mosquitoes on my patio in Miami?', lede: 'Look for water before you buy a candle.',
  quick: 'Empty every bit of standing water once a week. Mosquitoes lay their eggs in it, and a patio hides more than you think: saucers, folded covers, toys and the cups of bromeliads. After that, an EPA-approved repellent protects the people.',
  keys: ['No standing water means far fewer mosquitoes.', 'Bromeliads need flushing, not throwing out.', 'Bti granules treat water that you cannot drain.', 'UF/IFAS has not measured how well natural repellents work.'],
  body: `
## round | The ten-minute weekly round

Pick a day and go clockwise from the door:

- Tip out plant saucers.
- Shake the folds of furniture covers and umbrellas.
- Turn over empty pots, buckets and toys.
- Check the tray under the grill and the air conditioner drip.
- Look along the gutter above you.

## keep | Water you want to keep

| Feature | What UF/IFAS advises |
| Birdbath | New water every two or three days |
| Pet bowl outdoors | Refresh daily |
| Small water garden | Top up until it overflows and washes the larvae out |
| Larger water feature | Add a pump so the surface moves |
| Rain barrel | A tight cover or a screen |

All of these come from the [UF/IFAS mosquito page](https://gardeningsolutions.ifas.ufl.edu/care/pests-and-diseases/pests/mosquitoes/).

## brom | Do I have to give up my bromeliads?

No. Some mosquitoes do breed in the pool at the center, so aim a hose into each cup during your weekly round. You can also drop in Bti, a bacterium sold as granules or small "dunks". Read the bag: it must say <i>israelensis</i>, and UF/IFAS says it does not harm pets or people when used as directed.

## people | Protecting whoever is sitting there

The University of Florida’s advice is a repellent with DEET, used as the label says. A fan by the table is a cheap extra, since a mosquito is a weak flyer. We would not promise anything about citronella pots: the same page says natural products have not been tested by its researchers.

## design | A layout that drains itself

Raise containers on feet, choose furniture with slatted seats and leave a hand’s width between a planter and the wall. You can then see the puddles, and reach them.`,
  related: ['/blog/pots-and-drainage', '/patio-decorating-miami', '/questions/houseplants-outside-miami', '/garden-decorator-coconut-grove'], sources: ['mosq'],
  faq: [['Which plants keep mosquitoes away?', 'We would not rely on any. The University of Florida has not confirmed how well natural products repel them. Removing water does more.'], ['When is it worst in Miami?', 'In the rainy season, roughly mid-May to mid-October, when containers fill up almost daily.']] },

{ path: '/questions/grow-herbs-on-a-balcony-miami', img: 'studio', title: 'Can I Grow Herbs on a Balcony in Miami?', desc: 'Yes. Which herbs to grow on a Miami balcony in each season, which ones to pot alone, and how to stop them drying out. From UF/IFAS planting dates.',
  h1: 'Can I grow herbs on a balcony in Miami?', lede: 'Yes, but the calendar runs backward here.',
  quick: 'A sunny balcony is a good place for herbs. Grow parsley, dill and cilantro in the cooler months, from about October, and switch to basil, rosemary and Mexican tarragon when the heat comes. Keep mint in a pot by itself.',
  keys: ['October starts the main herb season in South Florida.', 'Basil and rosemary carry you through summer.', 'Mint spreads, so give it its own container.', 'Small pots dry out faster than large ones.'],
  body: `
## season | What to plant, and when

The dates come from the [UF/IFAS South Florida calendar](https://ask.ifas.ufl.edu/publication/EP452).

| Months | Plant these |
| October to January | Parsley, dill, fennel, cilantro, thyme |
| April to June | Basil, rosemary, Mexican tarragon, lemon grass |
| July and August | Oregano and mint, as young plants instead of seeds |
| September | Basil, rosemary and mint again |

If you moved here from the north, that takes some getting used to. Winter is when the salad grows.

## one | One box that looks good and tastes good

Try a trough about two feet long: rosemary at one end, thyme trailing over the front, oregano between them. All three like sun and do not mind drying out a little. Give basil its own pot, since it drinks more. UF/IFAS suggests [dwarf kinds such as ‘Spicy Globe’](https://gardeningsolutions.ifas.ufl.edu/plants/edibles/vegetables/basil/) for containers.

## water | Watering without drowning them

Push a fingertip just under the surface each day until you learn the rhythm. Dry means water until it runs out below, then empty the dish. [Clay dries sooner than plastic](https://gardeningsolutions.ifas.ufl.edu/design/types-of-gardens/growing-vegetables-in-containers/), because moisture also leaves through the sides.

## high | On a high floor

Wind shreds soft leaves like basil and cilantro. Put the box low, behind the solid part of the railing, or stand it on the kitchen side of a chair. Rosemary has tougher needles and can take the exposed corner. Never hang a planter on the outside of the rail.

## eat | Pick little and often

Cutting the tips makes most herbs branch and look fuller, so cooking from the pot also keeps it tidy.`,
  related: ['/blog/small-balcony-layout', '/balcony-decorating-miami', '/blog/watering-potted-plants-miami', '/guides/best-time-to-decorate-a-garden-miami'], sources: ['calendar', 'herbs', 'basil', 'vegpots'],
  faq: [['Can I grow tomatoes on a balcony too?', 'Yes, with plenty of sun and a deep pot. UF/IFAS lists them as an easy crop to plant in October in South Florida.'], ['Will herbs grow in shade?', 'Poorly. Most want the same sun as vegetables. On a shaded balcony, grow foliage plants and keep a pot of herbs on a sunny windowsill.']] },

{ path: '/questions/patio-furniture-salt-air-miami', img: 'condo', title: 'What Patio Furniture Lasts in Miami’s Salt Air?', desc: 'Aluminum, teak, stainless steel and wicker compared for Miami patios near the bay, with cleaning tips and the cushion fabrics that dry quickly.',
  h1: 'What patio furniture lasts in Miami’s salt air?', lede: 'Look at the screws before you look at the cushions.',
  quick: 'Powder-coated aluminum is the easiest choice near the bay: light, and with no iron to rust. Teak lasts well and turns silver. Stainless steel can stain in salt air, most of all under a roof, where rain never rinses it.',
  keys: ['Aluminum for little work, teak for weight and warmth.', 'Brown marks on stainless steel are usually cosmetic.', 'Covered patios need more rinsing, not less.', 'Polyester or acrylic covers with polyester filling dry fastest.'],
  body: `
## table | Materials compared

| Material | For | Against |
| Powder-coated aluminum | Light, nothing to oil | Can blow over on a high floor |
| Teak | Heavy, sits firmly | Goes gray unless you oil it |
| Stainless steel | Slim and strong | Needs regular rinsing near salt |
| Wrought iron | Very stable | Rusts wherever the paint is chipped |
| Synthetic wicker | Comfortable, light | Quality varies, so check the frame inside |

UF/IFAS names [wrought iron, aluminum, teak and some wicker](https://gardeningsolutions.ifas.ufl.edu/design/outdoor-living/outdoor-living-spaces/) as materials that stand up to rain and humidity. The remarks on salt and wind are ours.

## stain | Why did my stainless steel turn brown?

Builders call it tea staining. Salt and dirt settle on the metal and disturb its protective layer. A bulletin from [the construction company AECOM Hunt](https://aecom.com/wp-content/uploads/documents/hunt-quality/bulletins/Bulletins101026/Issue_68_051300_SS_Tea_Staining_081626.pdf) says it is generally cosmetic, and that sheltered places suffer more because rain does not wash them.

So a chair under your balcony ceiling can look worse than one left out in the weather.

## check | A two-minute shop check

1. Hold a magnet to the frame. If it sticks firmly, there is ordinary steel or a cheaper stainless grade inside.
2. Turn the chair over and look at the screws. Cheap ones rust first and streak the legs.
3. Lift it with one hand. If you can, so can a gust on the 20th floor.
4. Unzip a cushion. You want polyester filling, which drains, and not a solid block of sponge.

## rinse | The habit that adds years

Rinse frames with fresh water every few weeks, then wipe the joints. Wash cushion covers before stains set. On a balcony, a damp cloth and a bucket do the job without dripping on the neighbors.`,
  related: ['/garden-decorator-edgewater', '/balcony-decorating-miami', '/blog/salt-tolerant-plants-near-the-bay', '/guides/what-you-need-to-decorate-a-garden'], sources: ['outdoor', 'tea'],
  faq: [['Should I cover furniture when I am away?', 'A cover that breathes helps. One that traps damp makes staining worse, and any cover has to come off before a storm.'], ['Do you sell furniture?', 'We choose it with you and list each piece at its price. You approve the list before we order.']] },

{ path: '/questions/grill-or-fire-pit-on-condo-balcony-florida', img: 'balcony', title: 'Can I Have a Grill or Fire Pit on My Condo Balcony in Florida?', desc: 'Gas and charcoal grills are not allowed on Florida condo balconies. What the fire code says, the small electric exception, and safer ways to add glow.',
  h1: 'Can I have a grill or fire pit on my condo balcony in Florida?', lede: 'Flames, no. A small electric grill, perhaps.',
  quick: 'No gas or charcoal grill, and no fire pit. Florida’s fire code bans them on the balconies of apartments and condos, under overhangs and within 10 feet of the building. A listed electric tabletop grill of up to 200 square inches is allowed, unless your building says otherwise.',
  keys: ['The ban covers heating devices too, not only cooking.', 'You may not even store a grill on the balcony.', 'Electric tabletop models have a size limit.', 'Your association can be stricter than the code.'],
  body: `
## code | What the code says

St. Johns County’s fire marshal publishes [the wording in plain sight](https://www.sjcfl.us/grills-apartments-condos/). It is a statewide code, so the same text reaches Miami.

| Item on a condo balcony | Allowed? |
| Charcoal grill | No |
| Portable gas grill | No |
| Fire bowl or fire pit | No, it counts as a device for heating |
| Listed electric tabletop grill, up to 200 square inches | Yes, if the building agrees |
| A stored grill that is never lit | No |

A cooker permanently installed under a permit is a separate case. That is a job for your association and a licensed contractor. Section numbers change between editions, so confirm the current text with Miami-Dade Fire Rescue.

## house | Does this cover a house?

No. That section leaves out one- and two-family homes. At a house, keep any flame well away from walls, roofs, cushions and dry palm leaves, and follow the maker’s distances.

## glow | The glow without the flame

People mostly want a fire pit for what it does to the evening. You can have that:

- Battery lanterns grouped low on the floor, where embers would be.
- Warm bulbs on a string, [without any wiring](/blog/patio-lights-without-wiring).
- Seats turned inward around a small table, close enough to talk.
- Copper, rust and deep red fabrics.

## cook | Making room for a tabletop grill

Give it a steady surface of its own, away from fabrics and leaves, and plug it straight into an outlet meant for outdoors. We would plan it beside the door, so nobody carries hot food past the chairs.`,
  related: ['/condo-garden-decorating-miami', '/blog/condo-balcony-rules-miami', '/blog/patio-lights-without-wiring', '/rooftop-garden-decorating-miami'], sources: ['grill'],
  faq: [['Are candles allowed?', 'The section we quote is about grills and similar devices. Many buildings ban open flames in their own rules, so use battery candles unless the office says yes in writing.'], ['Does a ground-floor patio count as a balcony?', 'St. Johns County treats first-floor patios as balconies for this rule. Ask Miami-Dade Fire Rescue how it is applied here.']] },

{ path: '/questions/pots-next-to-pool-fence-florida', img: 'hotel', title: 'Can I Put Pots Next to a Pool Fence in Florida?', desc: 'Why big pots and benches should stay away from a Florida pool fence, what the pool barrier law says, and how to decorate the area safely.',
  h1: 'Can I put pots next to a pool fence in Florida?', lede: 'Not where a child could climb on them.',
  quick: 'Keep anything a small child could stand on away from the outside of the fence. Florida law says a pool barrier may not sit where a permanent structure or similar object can be used to climb it. A heavy planter does the same job as a step.',
  keys: ['The barrier must be at least 4 feet high on the outside.', 'Climbable objects beside it defeat its purpose.', 'Low, soft plants are the safest neighbors.', 'Put the large containers inside the fence, back from the edge.'],
  body: `
## law | The rule behind the advice

[Section 515.29](https://m.flsenate.gov/statutes/515.29) covers pools at Florida homes. It asks for a barrier with no gaps or footholds, a gate that closes and latches by itself, and no permanent structure, equipment or similar object in a position where it helps someone climb over.

The statute does not mention flowerpots. A lawyer might argue about "permanent". A four-year-old will not, so we treat a heavy pot as a step and leave it out.

## zones | Where things can go

| Zone | Fine | Keep out |
| Outside, beside the fence | Low, soft grasses in the ground | Planters, benches, storage boxes |
| By the gate | Nothing | Anything that could stop it closing |
| Inside, against the fence | Medium pots | Pieces that make a ladder for the way out |
| Around the water | Clear, dry floor | Loose mats and trailing leaves |

How far is far enough? The law gives no number for objects. We like to leave a full adult stride, and more beside anything that can be pushed.

## soften | Making a pool fence look less like a fence

Work with height on the inside. Three tall plants, set back and grouped at one end, pull the eye past the bars. A single color on the pots calms the rest. If the fence is mesh, choose foliage in a similar dark green and it fades into the background.

## before | Before you move anything

Walk the outside at a child’s height. Look for tables, coolers, tree stumps and the neighbor’s stacked chairs. Then try the gate from a few inches open: it should shut and latch without help.

An inspector or your pool contractor has the final word on whether a barrier passes.`,
  related: ['/guides/hotel-pool-deck-plants', '/residential-garden-decorating-miami', '/guides/pet-safe-patio-plants', '/hotel-garden-decorating-miami'], sources: ['pool'],
  faq: [['Does this apply to hotel pools?', 'Section 515.29 is about residential pools. Public and hotel pools have separate rules, so check with the property’s pool operator.'], ['Can a hedge replace the fence?', 'Do not count on it. The law asks for a barrier without gaps that a young child could crawl or squeeze through.']] },

{ path: '/questions/keep-potted-plants-alive-while-away', img: 'pots', title: 'How Do I Keep Potted Plants Alive While I’m Away?', desc: 'Weekend, two weeks or a whole season away from Miami: how to keep potted plants watered, with wicks, saucers and timers, and when to ask a person.',
  h1: 'How do I keep potted plants alive while I’m away?', lede: 'Count the days, then pick the method.',
  quick: 'For a weekend, water well and pull the pots into shade. For one or two weeks, use self-watering containers or a tray of pebbles and water. For anything longer than a month, a person beats every gadget.',
  keys: ['Shade buys more time than extra water.', 'Pebble trays add about a week for indoor pots.', 'Give a plant-sitter one page, not a phone call.', 'From June to November, leave a storm plan as well.'],
  body: `
## days | How long will you be gone?

| Time away | What to do |
| 2 to 4 days | Soak, let drain, move out of direct sun |
| 1 to 2 weeks | Self-watering pots, or a [saucer of pebbles and water](https://gardeningsolutions.ifas.ufl.edu/design/outdoor-living/vacation-plant-care/) |
| 3 to 4 weeks | A cotton wick running from a raised bucket into the soil |
| Over 4 weeks | A neighbor, every week, or board the plants at their home |

The wick and pebble methods come from UF/IFAS, which describes them for indoor plants. Outdoors in July they run dry sooner, so test your setup over a normal weekend first.

## before | The evening before you leave

1. Group everything in the shadiest corner. Plants standing together lose less moisture.
2. Pinch off open flowers and yellow leaves.
3. Water twice, half an hour apart, so dry soil has time to swell.
4. Empty the dishes outdoors, or you will come home to [mosquitoes](/questions/mosquitoes-on-patio-miami).
5. Send a photo of the finished corner to whoever has the key.

## season | Leaving Miami for the summer

Many people go north just as the rain begins. An open patio may get plenty of water without you, yet a covered balcony gets none. That season also brings [hurricanes](/guides/hurricane-prep-patio-balcony). Name one person who can bring in the light things, and show them where each piece fits before you fly.

## tough | Or own fewer thirsty plants

If you travel every month, change the plants and not the plumbing. Silver buttonwood, coontie and crown of thorns forgive a missed week far better than ferns and coleus do. A larger container also helps, because it holds more moisture.`,
  plants: ['silver-buttonwood', 'coontie', 'saw-palmetto', 'blanket-flower'], related: ['/blog/watering-potted-plants-miami', '/vacation-rental-garden-decorating-miami', '/guides/hurricane-prep-patio-balcony', '/blog/pots-and-drainage'], sources: ['vacation'],
  faq: [['Can I use a hose timer on a balcony?', 'Only if you have an outdoor tap and nobody lives below a leak. For most condos, a self-watering pot is safer.'], ['Do upside-down bottles work?', 'They help for a day or two. The flow is hard to predict, so try one while you are at home.']] },

{ path: '/questions/flowers-that-bloom-all-year-miami-pots', img: 'entry', title: 'What Flowers Bloom All Year in Pots in Miami?', desc: 'Crown of thorns blooms all year in Miami pots. See how to combine it with bougainvillea, pentas and winter flowers so something is always in color.',
  h1: 'What flowers bloom all year in pots in Miami?', lede: 'One plant truly does. A relay covers the rest.',
  quick: 'Crown of thorns is the reliable one: it flowers all year, tolerates salt spray and does not mind drying out. For more color, run a relay. Pentas and coleus take the summer, bougainvillea shines in winter, and petunias fill the cool gap.',
  keys: ['Crown of thorns flowers in every month.', 'Bougainvillea needs direct sun and slightly dry soil.', 'Coleus gives color from its leaves, with no flowers needed.', 'Replace short-lived flowers twice a year, in fall and spring.'],
  body: `
## relay | A year of color, handed on

| Season | Leading plant | Supporting cast |
| December to March | Bougainvillea | Petunia, impatiens, begonia |
| March to May | Crown of thorns | Blanket flower, zinnia |
| June to September | Pentas | Vinca, coleus |
| October and November | Crown of thorns | Salvia, verbena |

The seasonal names are from the [UF/IFAS South Florida calendar](https://ask.ifas.ufl.edu/publication/EP452).

## crown | Meet crown of thorns

It is a succulent with small pink, red, yellow or white flowers and stems covered in spines. UF/IFAS calls it [a good flowering container plant](https://gardeningsolutions.ifas.ufl.edu/plants/ornamentals/crown-of-thorns/) that is heat tolerant. Give it full sun and leave it alone. The milky sap irritates skin, so wear gloves, and do not set it beside a walkway or a child’s chair.

## boug | Why is my bougainvillea only green?

Usually too much shade, too much water, or both. The bright "petals" are really leaves called bracts, and without direct sun [they will not appear](https://gardeningsolutions.ifas.ufl.edu/plants/ornamentals/bougainvillea/). Trim it in late winter after the show or as the rains begin. Cutting it in September costs you the next display.

## pentas | Summer’s hardest worker

Pentas keep going through July heat and bring butterflies and hummingbirds. Iguanas like the pink ones, so pick red or white [if you have those visitors](/questions/keep-iguanas-away-from-potted-plants).

## arrange | Keep the main pot, change the guests

Plant one permanent shrub in the largest container. Leave a ring of open soil around it, about a hand wide, for the seasonal flowers. Twice a year you replace the ring and never touch the middle. It takes about twenty minutes, and the front door looks new.`,
  plants: ['blanket-flower', 'beach-sunflower', 'firebush', 'heliconia'], related: ['/front-door-decorating-miami', '/blog/front-door-pots', '/guides/best-time-to-decorate-a-garden-miami', '/guides/choose-garden-colors'], sources: ['crown', 'boug', 'pentas', 'coleus', 'calendar'],
  faq: [['What flowers in the shade?', 'Few things do for long. Impatiens and begonias manage in winter. Otherwise use colored leaves, such as coleus and bromeliads.'], ['Which of these is safest around pets?', 'Ask before you buy. Crown of thorns and bougainvillea both have thorns, and our pet guide links to the ASPCA list so you can check any plant by name.']] },

{ path: '/questions/plants-not-to-buy-miami', img: 'pots', title: 'Which Plants Should I Not Buy for a Miami Garden?', desc: 'Eight invasive plants still found in South Florida gardens and what to plant instead, from University of Florida lists. Plus how to check any plant.',
  h1: 'Which plants should I not buy for a Miami garden?', lede: 'Being for sale does not make it a good idea.',
  quick: 'Skip Mexican petunia, common lantana, beach naupaka, Surinam cherry, umbrella tree, wedelia, wild taro and coral ardisia. The University of Florida lists all of them as invasive in the south of the state, and each has a good-looking replacement.',
  keys: ['Some invasive ornamentals are still produced and sold.', 'Birds, wind and trimmings carry seeds from a patio pot as well.', 'Sterile varieties of petunia and lantana exist. Ask for them by name.', 'Look up any plant in the UF/IFAS assessment before paying.'],
  body: `
## swap | Swap this for that

| Leave it | Take this home |
| Mexican petunia | Carolina wild petunia, or sterile ‘Purple Showers’ |
| Common lantana | Buttonsage, or a sterile Bloomify type |
| Beach naupaka | Beachberry, or yellow necklacepod |
| Surinam cherry | Simpson’s stopper |
| Coral ardisia | Marlberry, cocoplum or firebush |
| Wedelia | Beach creeper |
| Wild taro | String-lily |
| Australian umbrella tree | Ask your nursery for a native that fits the spot |

The pairs come from a UF/IFAS table of [invasive plants and their substitutes](https://ask.ifas.ufl.edu/publication/EP483) for South Florida.

## why | Does one pot on a patio matter?

It can. Mexican petunia [spreads from home gardens into natural areas](https://gardeningsolutions.ifas.ufl.edu/care/weeds-and-invasive-plants/mexican-petunia/) and crowds out the plants that belong there. A bird eating cherries on your terrace does not know where the property ends.

## label | Reading a nursery label

"Florida" on a tag may only mean it was grown here. Look for the scientific name in small italics, because common names overlap. <i>Scaevola taccada</i> is the invasive naupaka. <i>Scaevola plumieri</i> is the native beachberry, and the two can sit on the same bench.

## check | Look it up in a minute

1. Type the scientific name into the [UF/IFAS assessment](https://assessment.ifas.ufl.edu/).
2. Read the result for the south zone. A plant can be fine in Tallahassee and a problem here.
3. If it says invasive, look for a named sterile variety or choose a native.

## have | What if I already own one?

Bag the seed heads and trimmings and put them in the trash, not on a compost heap. Then replace the plant when it next needs repotting. There is no need to panic about a healthy pot this weekend.`,
  plants: ['simpsons-stopper', 'firebush', 'cocoplum', 'coontie'], related: ['/potted-garden-design-miami', '/questions/houseplants-outside-miami', '/garden-decorator-coral-way', '/blog/salt-tolerant-plants-near-the-bay'], sources: ['invasive', 'petunia', 'assess'],
  faq: [['Is it illegal to own these plants?', 'Not always. A plant can be listed as invasive by the university without being prohibited by law. The state keeps a separate list of prohibited species.'], ['Do you ever use non-native plants?', 'Yes, when they behave. We check them first, and natives make up most of the plants shown on this site.']] },
].map(x => ({ ...x, kind: 'Question' }));
