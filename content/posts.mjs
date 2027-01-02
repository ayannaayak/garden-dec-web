// Blog posts and guides. Same light markup as areas.mjs: ## slug | Heading, ### Heading, lists, | tables | and [links](/page).
import { md, faqs, alts } from './areas.mjs'; import { questions, S } from './questions.mjs'; import { howto, niches as places } from './more.mjs'; import { depth } from './depth.mjs';
const IFAS = 'https://gardeningsolutions.ifas.ufl.edu', ASPCA = 'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants';
const src = {
  container: ['UF/IFAS: Container gardening', IFAS + '/design/types-of-gardens/container-gardening/'],
  choose: ['UF/IFAS: Choosing a container', IFAS + '/design/types-of-gardens/choosing-a-container/'],
  salt: ['UF/IFAS: Salt-tolerant plants', IFAS + '/plants/ornamentals/salt-tolerant-plants/'],
  shade: ['UF/IFAS: Landscaping in the shade', IFAS + '/design/landscaping-for-specific-sites/shady-landscapes/'],
  castiron: ['UF/IFAS: Cast iron plant', IFAS + '/plants/ornamentals/cast-iron-plant/'],
  brom: ['UF/IFAS: Bromeliads', IFAS + '/plants/ornamentals/bromeliads/'],
  muhly: ['UF/IFAS: Muhly grass', IFAS + '/plants/ornamentals/muhly-grass/'],
  saw: ['UF/IFAS: Saw palmetto', IFAS + '/plants/trees-and-shrubs/palms-and-cycads/saw-palmetto/'],
  seagrape: ['UF/IFAS: Seagrape', IFAS + '/plants/trees-and-shrubs/trees/seagrape/'],
  silver: ['UF/IFAS: Silver buttonwood', IFAS + '/plants/trees-and-shrubs/shrubs/silver-buttonwood/'],
  coco: ['UF/IFAS: Cocoplum', IFAS + '/plants/trees-and-shrubs/shrubs/cocoplum/'],
  heliconia: ['UF/IFAS: Heliconia', IFAS + '/plants/ornamentals/heliconia/'],
  native: ['UF/IFAS Polk County: Native plants in containers', 'https://blogs.ifas.ufl.edu/polkco/2023/05/10/growing-native-how-to-create-a-beautiful-garden-in-a-container/'],
  fert: ['UF/IFAS Miami-Dade: Fertilizer ordinance', 'https://blogs.ifas.ufl.edu/miamidadeco/2023/05/15/may-15-miami-dades-annual-fertilizer-ordinance-goes-into-effect/'],
  illinois: ['University of Illinois Extension: Container drainage', 'https://extension.illinois.edu/container-gardens/container-drainage-options'],
  apcc: ['ASPCA: Poison Control', 'https://www.aspca.org/pet-care/aspca-poison-control'],
  mosq: ['UF/IFAS Palm Beach County: Mosquito prevention', 'https://blogs.ifas.ufl.edu/palmbeachco/2018/06/21/mosquito-prevention-tips-what-you-should-know-and-do/'],
  nhc: ['National Hurricane Center: Glossary', 'https://www.nhc.noaa.gov/aboutgloss.shtml'],
  city: ['City of Miami: Prepare your home or business', 'https://www.miami.gov/My-Home-Neighborhood/Hurricane-Guide/Before-a-Storm/Prepare-your-Home-or-Business'],
  trees: ['City of Miami: Hurricane tree preparedness', 'https://www.miami.gov/My-Home-Neighborhood/Hurricane-Guide/Hurricane-Tree-Preparedness-Post-Storm-Maintenance'],
  county: ['Miami-Dade County: Guide to hurricane readiness (PDF)', 'https://www.miamidade.gov/hurricane/library/guide-to-hurricane-readiness.pdf'],
  esfi: ['Electrical Safety Foundation: Outdoor decoration safety', 'https://esfi.org/outdoor-decoration-safety-tips'],
  ada: ['ADA: 2010 Standards for Accessible Design', 'https://www.ada.gov/law-and-regs/design-standards/2010-stds/'],
  coontie: ['ASPCA: Coontie palm', ASPCA + '/coontie-palm'], sago: ['ASPCA: Sago palm', ASPCA + '/sago-palm'], monstera: ['ASPCA: Swiss cheese plant (monstera)', ASPCA + '/swiss-cheese-plant'], oleander: ['ASPCA: Oleander', ASPCA + '/oleander'], desert: ['ASPCA: Desert rose', ASPCA + '/desert-rose'], areca: ['ASPCA: Areca palm', ASPCA + '/areca-palm'], boston: ['ASPCA: Boston fern', ASPCA + '/boston-fern'], neo: ['ASPCA: Neoregelia', ASPCA + '/neoregelia'], cast: ['ASPCA: Cast iron plant', ASPCA + '/cast-iron-plant'], calathea: ['ASPCA: Calathea', ASPCA + '/calathea'], pothos: ['ASPCA: Golden pothos', ASPCA + '/golden-pothos'], lantana: ['ASPCA: Lantana', ASPCA + '/lantana'], parlor: ['ASPCA: Parlor palm', ASPCA + '/parlor-palm'], spider: ['ASPCA: Spider plant', ASPCA + '/spider-plant'],
};
const post = ({ sources = [], ...x }) => ({ created: '2026-12-30', updated: '2026-12-30', ...x, alt: alts[x.img], body: md(x.body), faq: faqs(x.faq), sources: sources.map(k => src[k]) });

const blog = [
{ path: '/blog/garden-decorator-cost-miami', img: 'courtyard', title: 'What Does a Garden Decorator Cost in Miami?', desc: 'What you pay for garden decorating in Miami: $350 or $750 per space at Patio Fronda, what each price covers, and what the plants and pots add.',
  h1: 'What does a garden decorator cost in Miami?', lede: 'Two fixed prices for the work, and one list for the things.',
  body: `
At Patio Fronda, decorating one space costs $350 for mid-level or $750 for full garden decoration. Plants, pots and furniture come on top, each with its own price on a list you approve first. Other studios charge in other ways, so always ask what the first number includes.

## two-parts | The price has two parts

Every garden decorating bill is made of work and things. Work is the design, the shopping, the planting and the setup. Things are what stays on your patio when we leave.

People get caught out when the two are mixed into one number. You cannot see whether you are paying for a better plan or a more expensive pot. So we keep them apart.

| | Mid-level, $350 | Full, $750 |
| A picture of your space first | Yes | Yes |
| Plants matched to sun, wind and salt | Yes | Yes |
| Pots filled, planted and placed | Yes | Yes |
| Care page and storm page | Yes | Yes |
| Furniture layout | No | Yes |
| Cushions, lanterns and plug-in lights | No | Yes |
| One set of colors for everything | No | Yes |

The [pricing page](/pricing) has the same list with more detail.

## per-space | What counts as one space

One balcony, one patio or one front door is one space. A house with a front door and a back patio has two, so it gets two pictures and two prices. You can say yes to both, to one, or to neither.

[A hotel or a condo deck](/hotel-garden-decorating-miami) works the same way. We count the areas, price each, and put them together on one page.

## what-moves | What makes the list longer or shorter

### Pots

Large pots can cost more than the plants in them. They also last longest, so this is where we would spend first. If you own good ones already, we use them.

### Plant size

A tall plant looks finished on day one. A young one costs less and takes a season or two to fill in. Many people buy one big plant as the star and let the others grow.

### Furniture

This is the widest range on any list. A sound old frame with new cushions often does the job. Tell us what you have before you shop.

### Getting it there

Stairs, booked elevators and tight parking all take time. Tell us early, and the plan will allow for it.

## save | Five ways to spend less

1. Decorate one space well instead of three thinly.
2. [Buy fewer, larger pots](/blog/pots-and-drainage).
3. Keep any furniture that is solid.
4. Pick tough plants, so you are not replacing them next year.
5. Start with mid-level and add seating later.

The last one works well. Live with the plants for a month and you will know where you want to sit.

## compare | How to compare two quotes

Put the same questions to everyone you ask. The cheapest first number is not always the cheapest garden.

- Are plants, pots and furniture included or extra?
- Will I see a drawing or picture before I pay?
- Does the price include delivery and setup?
- Who takes away the packaging and old pots?
- What happens if a plant dies in the first month?
- Is there a plan for storms?

If a quote is one line long, ask for the list. A good decorator will not mind.

## which | Which price fits you?

Choose mid-level if you like your furniture and want the space greener. Choose full if the space is empty, or if nothing in it goes together. [A front door](/front-door-decorating-miami) is usually mid-level, and [an empty balcony](/balcony-decorating-miami) is usually full.

Still unsure? Send photos of the space and say what bothers you about it. You get a picture and a price for every item, and saying no costs you nothing.
`, related: ['/pricing', '/services', '/blog/garden-decorator-vs-landscaper', '/guides/first-time-garden-decorating'],
  faq: [['Do I pay before I see anything?', 'No. You see a picture of your space and the full list first.'], ['Is $350 the price for my whole home?', 'It is for one space. Two spaces have two prices.'], ['Are plants included in the $750?', 'No. The $750 is for the decorating. Plants, pots and furniture are listed on their own lines.']] },

{ path: '/blog/garden-decorator-vs-landscaper', img: 'home', title: 'Garden Decorator or Landscaper: Who Do You Need?', desc: 'A garden decorator dresses the outdoor space you have. A landscaper changes the ground. Here is who to call for each job, with examples from Miami.',
  h1: 'Garden decorator or landscaper: who do you need?', lede: 'If it involves a shovel, call a landscaper. If it involves a chair, call a decorator.',
  body: `
A garden decorator works with what can be moved: pots, plants, furniture and lights. A landscaper works with the ground: beds, lawns, trees, drainage and irrigation. If you have a balcony, a patio or a front step, you probably need a decorator.

## short-version | Who does what

| Job | Decorator | Landscaper or contractor |
| Style a balcony or patio | Yes | Rarely |
| Potted plants and planters | Yes | Sometimes |
| Outdoor furniture and cushions | Yes | No |
| Plug-in lights and lanterns | Yes | No |
| Lawn care and mowing | No | Yes |
| Planting beds and trees | No | Yes |
| Paving, walls and drainage | No | Yes, with the right license |
| Irrigation | No | Yes, with the right license |
| New outdoor wiring | No | A licensed electrician |

## decorator | When a decorator is the right call

You like the bones of the space, but it looks bare or messy. The floor is fine, the walls are fine, and yet nobody sits there. That is a decorating problem.

### Typical decorator jobs

- An empty [condo balcony](/condo-garden-decorating-miami) with one lonely chair
- A front door that looks tired from the street
- A patio with good paving and no plants
- [A rental](/guides/renters-patio-balcony), where nothing can be fixed to the building
- [A hotel terrace](/hotel-garden-decorating-miami) that needs the same look in every corner

It is also the choice when you may move. Pots and furniture go with you. A planted bed does not.

## landscaper | When you need a landscaper

Water stands on the patio after rain. The lawn is dying. A tree leans over the roof. You want a hedge planted along the property line. None of that can be fixed with a nice pot, and we will tell you so.

### Permits and licenses

Building work, wiring and irrigation can need a license, and sometimes a permit. Rules differ by job, so ask the contractor which ones apply and check with the City of Miami if you are not sure. A decorator who offers to wire your patio is one to avoid.

## both | When you need both

Do the ground first and the decorating last. Paving is dusty, and heavy tools break pots. The usual order is:

1. Fix drainage, paving and walls.
2. Run any wiring and irrigation.
3. Plant trees and beds.
4. Add pots, furniture and lights.

If a landscaper is already working on your yard, send us their plan. We choose pots that go with it, and we stay clear of the sprinklers.

## designer | What about a landscape architect?

A landscape architect designs larger or more complex outdoor projects, often with levels, structures and drawings for permits. In Florida that title requires a license. For one patio with a good floor it is more than you need. For a new building or a sloping site it may be exactly right.

## example | Two examples

A couple has a tenth-floor balcony with a tiled floor and nothing on it. Nothing needs building, so this is decorating from start to finish. They need a weight limit, a plan and a few good pots.

A family has a backyard that floods every summer and a cracked slab. New chairs will not help while the water stands there. They need a contractor first, and a decorator once the floor is dry and level.

## questions | Three questions that settle it

- **Does the ground need to change?** If yes, start with a landscaper.
- **Do I own the place?** If no, a decorator is the safer choice.
- **Could I do this by moving things around?** If yes, that is decorating.

## us | What we do, and do not do

Patio Fronda decorates [balconies](/balcony-decorating-miami), [patios](/patio-decorating-miami), [front doors](/front-door-decorating-miami) and [groups of pots](/potted-garden-design-miami) in Miami. It costs $350 or $750 for each space, with [plants and pots listed separately](/pricing). We do not mow, dig, pave, wire or trim trees.

Not sure which side your job falls on? Send a photo. If you need a landscaper instead, we will say that.
`, related: ['/services', '/residential-garden-decorating-miami', '/blog/garden-decorator-cost-miami', '/guides/first-time-garden-decorating'],
  faq: [['Can a garden decorator plant things in the ground?', 'We do not. We plant in pots, so nothing is dug up and everything can move.'], ['Is a garden decorator the same as a garden designer?', 'The words overlap. A designer may plan beds, paths and planting. A decorator styles a space that is already built.'], ['Do I need a permit for potted plants?', 'Pots on your own patio are not building work. In a condo your association may still have rules, so ask first.']] },

{ path: '/blog/condo-balcony-rules-miami', img: 'condo', title: 'Condo Balcony Rules in Miami: What to Ask First', desc: 'Before you buy balcony plants in a Miami condo, ask about weight, water, colors, railings and storms. Here are the questions, ready to send.',
  h1: 'Condo balcony rules in Miami: what to ask first', lede: 'One email to the management office can save you a very heavy trip back down.',
  body: `
Every condo association in Miami writes its own balcony rules, so ask yours before you buy a single pot. Check five things: weight, water, what shows from outside, the railing, and storms. Get the answers in writing, because the person at the desk may change.

## where | Where the rules are written

Look in the declaration of condominium and in the house rules. The first is the legal document for the building. The second is usually a shorter list with the day-to-day details. If you rent, [your lease](/guides/renters-patio-balcony) can add more.

The management office can send you both. This post is practical advice, not legal advice, and your documents always win.

## email | An email you can copy

Send this before you shop:

- What weight may I put on my balcony, and how is it measured?
- Do pots need saucers, and may I wash the floor with a hose?
- Are there rules about colors, rugs, lights or screens that can be seen from outside?
- May anything be fixed to the wall, ceiling or railing?
- What must be brought inside before a storm, and when?
- How do I book the service elevator, and do delivery crews need insurance papers?

## weight | Weight

This is the one that matters most, and only the building can answer it. Do not guess from what a neighbor has.

Water alone weighs a little over 8 pounds a gallon. A large pot can hold several gallons of water in its soil after a storm, on top of the pot, the mix and the plant. Three of those in one corner add up quickly.

### How to stay well under

- Use one large pot and two medium ones, not five large ones.
- Choose fiberglass or resin where weight is tight, and add width for stability.
- Spread pots along the wall instead of piling them in a corner.
- [Never put stones in the bottom](/blog/pots-and-drainage). They add weight and do not help the plant.

## water | Water

Your floor is close to someone else’s ceiling. Drips carry soil, and soil stains. Saucers catch it, but do not let water sit in them, because standing water breeds mosquitoes. The University of Florida’s [Palm Beach County office](https://blogs.ifas.ufl.edu/palmbeachco/2018/06/21/mosquito-prevention-tips-what-you-should-know-and-do/) lists plant saucers among the places to clear.

Water slowly, in the morning, and stop when the first drops come through.

## looks | What can be seen from outside

Many associations want the building to look the same from the street. That can cover rug colors, [string lights](/blog/patio-lights-without-wiring), bamboo screens and even pots. If you get a list of allowed colors, send it to your decorator before the design, not after.

## railing | Railings and walls

Keep both clear. Nothing should hang over the rail or stand on a ledge, whatever the rules say, since anything that falls from height can kill. Drilling into a balcony wall or slab can also let water into the concrete, so expect the answer to be no.

Everything we use stands on the floor. For a sense of height, put a pot on a sturdy stand or choose [a taller plant that can take the wind](/guides/balcony-plants-high-floors).

## storms | Storms

Hurricane season runs from [June 1 to November 30](https://www.nhc.noaa.gov/aboutgloss.shtml). The City of Miami asks people to [bring patio furniture and plants inside](https://www.miami.gov/My-Home-Neighborhood/Hurricane-Guide/Before-a-Storm/Prepare-your-Home-or-Business). In a tower that means your living room. If you travel in summer, ask whether someone must clear the balcony before you go.

Our [hurricane guide](/guides/hurricane-prep-patio-balcony) has the full order of work.

## design | Turn the answers into a design

Once you have the answers, the design gets easier. A weight limit tells you how many pots. A color rule tells you which ones. The storm rule tells you how much you can store. We ask for all of it at the start of every [condo job](/condo-garden-decorating-miami).
`, related: ['/condo-garden-decorating-miami', '/balcony-decorating-miami', '/garden-decorator-brickell', '/guides/hurricane-prep-patio-balcony'], sources: ['mosq', 'nhc', 'city'],
  faq: [['Can my condo stop me from having plants?', 'It can set rules for balconies, and some are strict. Read your documents and ask for the reason, since there is often a version that is allowed.'], ['How much weight can a balcony hold?', 'It depends on how yours was built and its condition. Ask the management office or an engineer, and never rely on a number from the internet.'], ['Are string lights allowed?', 'In some buildings yes, in others only at certain times or not at all. Ask before you hang them.']] },

{ path: '/blog/pots-and-drainage', img: 'pots', title: 'Pots and Drainage: How to Choose a Pot That Works', desc: 'How to choose pots for a Miami patio or balcony: the right size, material and drainage, why stones in the bottom do not help, and what to skip.',
  h1: 'Pots and drainage: how to choose a pot that works', lede: 'A plant lives in its pot all year. Choose that first.',
  body: `
Choose a pot with a drainage hole, wide enough to stay upright and big enough that it will not dry out in a day. For shrubs, grasses and small palms in Miami, start at 14 to 16 inches across. If you love a pot with no hole, use it as a cover around a plain one.

## hole | The hole comes first

The University of Florida puts it simply: you [do not want your plant standing in wet soil](https://gardeningsolutions.ifas.ufl.edu/design/types-of-gardens/choosing-a-container/). Its container page also says overwatering is the most common reason potted plants die. A hole gives you room for mistakes, and in a Miami summer the sky makes some for you.

### If your pot has no hole

- Ask a shop to drill one. Clay and concrete can crack, so it is not a job for a hurry.
- Plant in a plastic pot with holes and drop it inside. Lift it out after rain and tip the water away.
- Use it for a lantern or umbrellas instead.

### Stones in the bottom

Skip them. The University of Illinois explains that water [gathers in the soil just above the gravel](https://extension.illinois.edu/container-gardens/container-drainage-options) instead of running into it, so the wet part moves up closer to the roots. Stones also take up room and add weight. A piece of mesh over the hole keeps the mix in and does the job people hope stones will do.

## size | Get the size right

Bigger is easier. More soil holds more water, so a large pot [forgives a missed day](/blog/watering-potted-plants-miami). UF/IFAS in Polk County suggests [at least 14 to 16 inches](https://blogs.ifas.ufl.edu/polkco/2023/05/10/growing-native-how-to-create-a-beautiful-garden-in-a-container/) for native plants in containers, and about 24 by 24 inches or more for larger shrubs and small trees.

| Plant | Pot width to start with |
| Flowers, such as blanket flower | 14 inches, planted in a group |
| Muhly grass, coontie | 16 inches |
| Firebush, cocoplum | 18 to 24 inches |
| A small tree or large shrub | 24 inches or more |

The 18-inch step is our own rule of thumb. On a balcony, check [the weight your building allows](/blog/condo-balcony-rules-miami) before you go up a size.

## material | What the pot is made of

### Clay

Looks right almost anywhere in Miami and breathes well. It also dries fast and breaks when it falls. Good for plants that like to be dry.

### Glazed ceramic

Holds water longer and brings strong color. Heavy, which helps in wind and hurts in elevators.

### Fiberglass and resin

Light, so they suit balconies with weight limits. Choose a wide base, because a light pot with a tall plant tips easily.

### Concrete

Very stable and very heavy. Best at ground level, where nobody will ask you to move it before a storm.

### Metal

It gets hot in full sun and [rusts near salt water](/blog/salt-tolerant-plants-near-the-bay). We rarely use it outdoors here.

## shape | Shapes that cause trouble

- **Narrow at the bottom, wide on top:** pretty, and the first to fall.
- **A neck smaller than the body:** you will never get the plant out in one piece.
- **Very shallow bowls:** they dry within hours in July.

## stand | Lift it off the floor

Pot feet, or three flat tiles, leave a small gap below. Water runs out, the floor dries and the stain is smaller. Do not leave a deep saucer full after rain, since mosquitoes breed in standing water.

For large pots, plan wheels before you plant. The university suggests a dolly with wheels, and you will be glad of it on [the first storm day](/guides/hurricane-prep-patio-balcony).

## soil | Fill it with the right thing

Use fresh potting mix, not soil from the yard. Yard soil packs down in a pot and stops draining. Leave an inch or two free at the top so water soaks in instead of running over the edge.

## group | Make them look good together

Use an odd number, three heights and one color that repeats. Plants sharing a pot must want the same light and water. If you would rather skip the lifting, our [potted garden design](/potted-garden-design-miami) covers all of this for one space, and [mid-level is $350](/pricing) plus the pots and plants on your list.
`, related: ['/potted-garden-design-miami', '/blog/watering-potted-plants-miami', '/blog/front-door-pots', '/garden-decorator-wynwood'], sources: ['choose', 'container', 'native', 'illinois', 'mosq'],
  faq: [['Do outdoor pots need drainage holes?', 'Yes. Rain fills a pot without one, and roots rot in standing water.'], ['Can I use yard soil in a pot?', 'Better not. It packs down and drains badly. Use fresh potting mix.'], ['Is clay or plastic better in Miami?', 'Clay is steadier and dries faster. Plastic is lighter and holds water longer. Pick by the plant and by who will water it.']] },

{ path: '/blog/shade-plants-miami-patio', img: 'courtyard', title: 'Shade Plants for a Miami Patio That Gets No Sun', desc: 'Good shade plants for a Miami patio, how to tell bright shade from deep shade, and what to do in the corner where nothing seems to grow.',
  h1: 'Shade plants for a Miami patio that gets no sun', lede: 'Shade is a gift in August. You just need different plants.',
  body: `
For a shady Miami patio, start with cast iron plant, coontie, monstera and bromeliads. Use heliconia where there is bright shade and you can keep the soil moist. In the darkest corner, put a bench or a lantern instead of another plant.

## measure | First, find out how shady it is

Shade is not one thing. Check at noon on a clear day and hold your hand above the floor.

- **A sharp shadow:** that spot is sun, at least for now.
- **A soft, blurry shadow:** bright shade. Most plants on this page will grow.
- **No shadow you can see:** deep shade. The list gets short.

Check again in the late afternoon. Many patios are shady until 3 and then get two harsh hours, and that is enough to burn a shade plant.

## plants | Plants that do well

| Plant | Light | Good to know |
| Cast iron plant | Filtered to deep shade | Never in full sun. Slow and very tough |
| Coontie | Sun to shade | Neat and low. Toxic to pets |
| Monstera | Part shade to shade | Big leaves, wants room. Toxic to pets |
| Bromeliads | Depends on the kind | Color without waiting for flowers |
| Heliconia | Part shade | Needs rich, moist soil |
| Saw palmetto | Almost any light | Prefers sun, so it grows slower |

### The quiet one: cast iron plant

The University of Florida says you can [always count on it in deep shade](https://gardeningsolutions.ifas.ufl.edu/design/landscaping-for-specific-sites/shady-landscapes/), and adds that its dark leaves do little to brighten a corner. Put it in a pale pot and that problem is solved.

### The colorful one: bromeliads

Some want deep shade and some want full sun, so ask for the light needs of the one you are buying. They hold water in the cup of their leaves. That water can breed mosquitoes, so rinse the cups out often or choose something else.

### The showy one: heliconia

The hanging red and yellow kind stops people in their tracks. The university calls [fertile, moist soil](https://gardeningsolutions.ifas.ufl.edu/plants/ornamentals/heliconia/) non-negotiable. Pick it if someone will water, and skip it if nobody will.

## avoid | What to leave at the nursery

Muhly grass, beach sunflower and blanket flower all want sun. In shade they stretch, stop flowering and give up. Crotons and other bright leaves often fade to green too. The label tells you, and so does the place where the shop keeps them.

Fertilizer will not fix it. A plant that is short of light cannot use more food.

## brighten | Make a dark patio look brighter

Color comes from objects here, not from flowers.

1. Use pale or glazed pots, which catch what light there is.
2. Repeat one light color in the cushions and the rug.
3. Choose leaves of different shapes: one large, one narrow, one fine.
4. Add [low lamps](/blog/patio-lights-without-wiring), so the patio works at night as well.

A mirror can help, but never where it could catch direct sun or confuse birds.

## water | Water less than you think

Shaded pots dry slowly. [Check with a finger](/blog/watering-potted-plants-miami) and water only when the top inch is dry. Yellow, soft leaves in a shady pot usually mean too much water, not too little.

After heavy rain, tip out saucers. Covered patios are the opposite: rain never reaches the pots at the back, so they rely on you even in the wet season.

## empty | The corner where nothing grows

Stop buying plants for it. Put a bench, a big empty jar or a tall lantern there, and place living plants two steps forward where the light is better. From the house it reads as one full, green corner.

## layout | A simple layout for a shady patio

Place one monstera in a large pot at the back, cast iron plants in a pair beside it, and a pale bowl of bromeliads low in front. Add two chairs facing it. If you have pets, swap the monstera and coontie for plants in our [pet guide](/guides/pet-safe-patio-plants).

Shade like this is typical of [Coconut Grove](/garden-decorator-coconut-grove) and of some house fronts in [Coral Way](/garden-decorator-coral-way), but any walled courtyard can have it. [Patio decorating](/patio-decorating-miami) is $350 with plants and pots planned for you, or $750 with seating and lights too.
`, plants: ['monstera', 'coontie', 'heliconia', 'saw-palmetto'], related: ['/patio-decorating-miami', '/garden-decorator-coconut-grove', '/blog/patio-lights-without-wiring', '/guides/pet-safe-patio-plants'], sources: ['shade', 'castiron', 'brom', 'heliconia', 'coontie', 'monstera'],
  faq: [['What plant survives with no direct sun?', 'Cast iron plant is the safest answer. It grows in filtered and deep shade across Florida.'], ['Can I grow flowers in shade?', 'A few, such as heliconia in bright shade. For steady color, use pots, cushions and bromeliads.'], ['Is a covered porch the same as shade?', 'For light, yes. For water, no, because rain does not reach the pots. Water them by hand all year.']] },

{ path: '/blog/salt-tolerant-plants-near-the-bay', img: 'balcony', title: 'Salt-Tolerant Plants for Homes Near Biscayne Bay', desc: 'Which potted plants cope with salt air near Biscayne Bay, how to spot salt damage, when to rinse leaves, and which plants to keep farther inland.',
  h1: 'Salt-tolerant plants for homes near Biscayne Bay', lede: 'Salt air is hard on leaves, metal and patience. These plants can take it.',
  body: `
Near Biscayne Bay, choose seagrape, saw palmetto, silver buttonwood, cocoplum, beach sunflower or blanket flower. The University of Florida lists all of them as salt tolerant. Even these plants need fresh water, so do not treat them as something you can plant and forget.

## how-close | How close is close?

The university says plants [within about one-eighth of a mile of salt water](https://gardeningsolutions.ifas.ufl.edu/plants/ornamentals/salt-tolerant-plants/) should have at least some salt tolerance. That is roughly two city blocks. It also notes that people within a couple of miles have probably seen salt-spray damage.

Height and wind change the picture. An open balcony facing the bay catches more salt than a walled patio on the same street. If your windows need cleaning after a windy day, your plants do too.

## signs | What salt damage looks like

- Leaf edges and tips go brown and crisp, with the middle still green.
- The damage is on the side that faces the water.
- New leaves stay small.
- There is a dull white film you can wipe off with a finger.

Too much fertilizer can look similar, because it also leaves salts in the soil. If only one side of the plant is burned, blame the wind. If all sides are, look at the soil.

## list | The plants we would start with

| Plant | Salt | Best use |
| Seagrape | High | A screen with big round leaves |
| Saw palmetto | High | Stiff fans against a plain wall |
| Silver buttonwood | High | A clipped ball or a pale hedge |
| Cocoplum | High | A low, glossy hedge |
| Beach sunflower | High | Yellow flowers that spill over |
| Blanket flower | High | Red and yellow in the hottest spot |
| Muhly grass | Moderate | Soft movement, pink in fall |
| Firebush | Moderate | Flowers for butterflies, a little inland |

### Two warnings

Seagrape has large leaves that break down slowly, so expect to pick them up. It also dislikes being cut with hedge shears and should be pruned by hand.

Oleander grows well near salt and is sold everywhere, but it is highly toxic to people and pets. We leave it out.

## keep-away | What to keep out of sea wind

Monstera and heliconia belong in a sheltered courtyard. Their leaves are wide and soft, so wind tears them and salt browns the edges. If you want that lush look near the bay, place them behind a wall or indoors by a window.

## rinse | A simple rinse routine

1. Rinse the leaves with fresh water after a day of strong wind from the bay.
2. Do it in the morning, so they dry before night.
3. Now and then, [water the pot until it runs freely](/blog/watering-potted-plants-miami) from the hole. That washes salt out of the soil too.
4. On a balcony, ask about water rules first and use a watering can, not a hose.

## furniture | Salt and your furniture

Plants are only half of it. Painted steel rusts from the first scratch. Teak and aluminum last better, and cushions should be able to dry quickly. Hinges on folding chairs need a rinse as well, since that is where salt hides.

[String lights](/blog/patio-lights-without-wiring) suffer too. Check plugs and sockets for rust at the start of each season, and throw away anything that looks green or pitted.

## first-weeks | The first weeks matter most

Even a tough plant is weak when it has just moved. Keep new plants watered and, if you can, stand them out of the wind for a week or two. The university makes the same point: coastal plants need fresh water to get established.

## shape | Let the wind shape it

Do not fight for a perfect ball on an open terrace. Silver buttonwood grows into bent, windswept shapes by the sea, and that looks better than a plant that is always half burned.

We plan for salt on every [balcony](/balcony-decorating-miami) near the bay, above all in [Edgewater](/garden-decorator-edgewater) and [Brickell](/garden-decorator-brickell). In the [Upper Eastside](/garden-decorator-upper-eastside), it matters most on the streets nearest the water.

The plan is $350 or $750 for the space, with the plants on [their own lines](/pricing).
`, plants: ['seagrape', 'saw-palmetto', 'silver-buttonwood', 'cocoplum', 'beach-sunflower', 'blanket-flower'], related: ['/garden-decorator-edgewater', '/balcony-decorating-miami', '/guides/balcony-plants-high-floors', '/condo-garden-decorating-miami'], sources: ['salt', 'seagrape', 'silver', 'coco', 'oleander'],
  faq: [['Is bougainvillea salt tolerant?', 'The University of Florida calls it moderately salt tolerant and better a little further inland.'], ['Can I rinse salt off with pool water?', 'No. Pool water has its own chemicals and may be salty itself. Use fresh water.'], ['Do potted plants need more care near salt?', 'Yes. A pot holds little soil, so salt builds up faster. Water it through until it drains from time to time.']] },

{ path: '/blog/front-door-pots', img: 'entry', title: 'Front Door Pots: Size, Plants and Where to Put Them', desc: 'How to choose front door pots for a Miami home: the right size, plants for sun or shade, where to place them, and five mistakes that are easy to fix.',
  h1: 'Front door pots: size, plants and where to put them', lede: 'Two pots, larger than feels sensible. That is most of the answer.',
  body: `
Put a matched pair of large pots beside the door, with plants at least as high as the handle. Leave the full path and the door swing clear. In sun use silver buttonwood or firebush, and in shade use coontie or cast iron plant.

## curb | Start at the curb

Stand on the sidewalk and take one photo on your phone. Now look at the photo, not the house. What do you notice first? If it is the garage, a hose or the bins, the pots have work to do.

Do the same at night. A door that disappears after dark [needs a light](/blog/patio-lights-without-wiring) before it needs a plant.

## size | How big should the pots be?

Go bigger than the shop makes it seem. A pot that looks huge indoors looks normal outside and small from the street.

### A quick way to check

Cut a piece of cardboard to the height of the pot plus the plant. Stand it by the door and walk back to the curb. If it looks right in the shop but lost from there, go up a size. For most doors, pot and plant together should reach between the handle and the top of the frame.

## place | Where to put them

- One on each side, the same distance from the door.
- Far enough out that the door and any screen door open fully.
- Clear of the bell, the mailbox and the house number.
- Off the steps, where someone will trip in the dark.

If you only have room on one side, do not squeeze in a pair. Use a group of three on that side, at three heights.

Keep the way in wide enough for two people, a stroller or a wheelchair. The federal accessibility standard for public walkways is 36 inches of clear width, and it is a good minimum to copy at home.

## plants | What to plant

| Your entry | Tall | Low |
| Full sun | Silver buttonwood, clipped | Blanket flower |
| Sun for half the day | Firebush or Simpson’s stopper | Cocoplum, kept short |
| Shade | Monstera, if you have no pets | Cast iron plant |
| Near the bay | Seagrape or silver buttonwood | Beach sunflower |

Use the same plants on both sides. Two different pots with two different plants look like leftovers.

### With dogs, cats or small children

People and pets pass this spot every day. Coontie and monstera are toxic to dogs and cats, so choose something else if a curious nose lives here. The [pet guide](/guides/pet-safe-patio-plants) has options.

## color | Tie it to the door

Pick up one color from the house and use it once more. A coral door with green pots works, and so does a white door with plain clay. The plant, the pot and the door should look like they have met before.

If you plan to paint the door, choose the paint first. Pots are easier to match than walls.

## mistakes | Five mistakes that are easy to fix

1. **Many small pots.** Put them together in one group, or replace them with two large ones.
2. **Plants that need sun, in shade.** Swap them for leaves.
3. **Pots in the way of the door.** Move them out by a foot.
4. **A dead plant kept out of guilt.** Take it away today. An empty pot looks better.
5. **Dry pots under a porch roof.** Rain does not reach them. [Water by hand](/blog/watering-potted-plants-miami), as you would on a [Little Havana porch](/garden-decorator-little-havana).

## season | Through the year

Trim lightly after flowering and keep the pots full all year. For holidays, change one thing, such as a wreath or a lantern, and leave the plants alone. Before a storm, bring pots inside, or lay down any that are too heavy to move if your [storm plan](/guides/hurricane-prep-patio-balcony) says so.

## help | If you want it done

[Front door decorating](/front-door-decorating-miami) is a small job and usually [mid-level at $350](/pricing), with pots and plants on your list. Take the photo from the curb and you have already done your half. Older houses with a strong style, like those in the [Upper Eastside](/garden-decorator-upper-eastside), need a bit more thought about the shape of the pot.
`, plants: ['silver-buttonwood', 'firebush', 'simpsons-stopper', 'cocoplum', 'coontie', 'muhly-grass'], related: ['/front-door-decorating-miami', '/residential-garden-decorating-miami', '/garden-decorator-upper-eastside', '/blog/pots-and-drainage'], sources: ['silver', 'castiron', 'coontie', 'monstera', 'ada'],
  faq: [['Do front door pots have to match?', 'The pair beside the door should. Anything extra can differ, as long as one color repeats.'], ['What is the easiest plant for a sunny front door in Miami?', 'Silver buttonwood. It likes sun, copes with drought once settled and can be clipped to shape.'], ['How do I stop pots from being stolen?', 'Use large ones. A big pot of wet soil takes two people and a cart to move.']] },

{ path: '/blog/patio-lights-without-wiring', img: 'courtyard', title: 'Patio Lights Without Wiring: What Works Outdoors', desc: 'How to light a Miami patio or balcony without an electrician: plug-in string lights, lanterns and battery lamps, plus the safety checks that matter.',
  h1: 'Patio lights without wiring: what works outdoors', lede: 'Warm, low and in more than one place. No electrician needed.',
  body: `
Use one line of plug-in string lights for general light, and three or four battery lanterns placed low for warmth. Plug outdoor lights only into an outlet with GFCI protection, and use lights and cords marked for outdoor use. If you have no outdoor outlet, go all battery or ask a licensed electrician to add one.

## three | Three kinds of light

One bright lamp on the wall makes a patio feel like a parking lot. Several small ones make it feel like a room.

### General light: string lights

They let people see each other and the food. Hang them in one or two clean lines, not a web. Warm white, around 2700 K on the box, is kinder to faces than cool white.

### Low light: lanterns

Put them on the floor, beside pots and at the foot of a bench. Light from below picks out the leaves and gives the shadows that make evenings look good.

### Task light: one lamp

A rechargeable lamp on the table for eating or cards. Move it where it is needed and take it indoors to charge.

## safety | Safety, before style

Water and electricity share this space, so take ten minutes over it. The [Electrical Safety Foundation](https://esfi.org/outdoor-decoration-safety-tips) advises using a GFCI outlet whenever you use electricity outdoors.

- **GFCI:** the outlet with the test and reset buttons. Press test to see that it works. If it does not, stop and call an electrician.
- **Outdoor rated:** look for it on the lights and on any extension cord.
- **Dry connections:** keep plugs off the floor and out of puddles.
- **No damage:** throw away cords with cracks, bare wire or rust.
- **No trapped cords:** never run one under a rug or through a closed door.
- **No chains of cords:** one, of the right length. If you need more, you need an outlet.

Use LED candles in lanterns. An open flame, wind and dry palm leaves are a bad mix, and many buildings forbid flames on balconies.

## hang | How to hang lights without drilling

| Where | How | Watch out for |
| Between two walls | Removable outdoor hooks | Rough stucco, where they may not hold |
| Across a patio | Poles set in heavy planters | Wind, so keep the line short |
| On a balcony | Along the inside wall | [Your building’s rules on lights](/blog/condo-balcony-rules-miami) |
| On a pergola | Cable ties | Leave some slack |

Do not wrap lights around a balcony railing unless your building allows it. They can be seen from outside, and they can fall.

Test a [removable hook](/guides/renters-patio-balcony) for a day with something of the same weight before you trust it with glass bulbs.

## place | Where each light should go

1. Stand at the door you come out of. The first lantern goes at the far end, so your eye travels.
2. Put the second next to the biggest plant.
3. Put the third by any step or change of level.
4. String the line above the table, a little higher than you can reach.

Then turn off the bright wall light. It hides everything else.

## neighbors | Neighbors, bugs and sleep

Point light down or keep it low. A timer switches everything off when you forget. Fewer and warmer lights also draw fewer insects to the table than one strong white one.

## storm | Before a storm

String lights come down with the first round of storm prep. Unplug, dry and coil them, then store them with their hooks in one box. The City of Miami’s advice covers loose outdoor items in general, and a line of glass bulbs is certainly one. See the [hurricane guide](/guides/hurricane-prep-patio-balcony).

## electrician | When to call an electrician

Call one for a new outdoor outlet, wall lights, garden lights on a buried cable, or anything that trips the breaker. We do not wire. We hang plug-in lights and place lanterns, and that is part of [full decorating at $750](/pricing), with the lights themselves on your list. More about [patios](/patio-decorating-miami).
`, related: ['/patio-decorating-miami', '/guides/renters-patio-balcony', '/garden-decorator-coconut-grove', '/blog/small-balcony-layout'], sources: ['esfi', 'city'],
  faq: [['Can string lights stay up all year?', 'Check the packaging, since many sets are made for temporary use. In Miami, take them down before any storm and check them for rust each season.'], ['Are solar lights good enough?', 'For marking a path, yes. They need direct sun by day, so they are weak on [shady patios](/blog/shade-plants-miami-patio) and deep balconies.'], ['What if my balcony has no outlet?', 'Use rechargeable lamps and battery lanterns. Do not run a cord through a closed door.']] },

{ path: '/blog/small-balcony-layout', img: 'balcony', title: 'Small Balcony Layout Ideas With Real Measurements', desc: 'Four small balcony layouts with measurements, how much room a chair and a door need, and where to put plants so a narrow Miami balcony feels bigger.',
  h1: 'Small balcony layout ideas with real measurements', lede: 'Measure first. Most small balconies fail by three inches.',
  body: `
On a small balcony, keep one clear path, put everything else against the walls, and choose furniture that folds. A balcony 4 feet deep fits two folding chairs and a small table side by side, with one tall plant in the corner. Under 4 feet, sit sideways to the view.

## measure | Take four measurements

1. The depth, from the wall to the inside of the rail.
2. The width, from end to end.
3. The door: which way it opens, and how far.
4. The height of the rail, and of any solid part of it.

Write them on a photo of the balcony. Add anything that sticks out, such as an air conditioning unit, a drain or a pipe.

### How much room things need

These are working numbers we use for planning. Check them against your own furniture.

| Item | Space to allow |
| Folding chair, in use | About 2 by 2 feet, plus room for legs |
| Small round table | 24 inches across |
| A way through | 24 inches at the least, 30 is better |
| A medium pot | 16 inches |
| A large pot | 20 to 24 inches |

## try | Try it with tape

Mark each piece on the floor with painter’s tape. Then walk out with a cup in your hand and sit down on an indoor chair inside the marks. Open the door while you are sitting. This tells you more than any drawing.

## layouts | Four layouts that work

### 1. The bench, for balconies under 4 feet deep

A narrow bench along the house wall, one tall plant at the end and a small stool as a table. You look along the balcony, which makes it feel longer.

### 2. The café, for 4 to 5 feet

Two folding chairs with a round table between them, all in a line. The tall plant stands in the corner farthest from the door and a low group sits beside it.

### 3. The corner, for 5 feet or more

Two seats at a right angle, with a low table where they meet. Plants fill the corner behind them. This is the best one for talking.

### 4. The garden, for people who rarely sit out

One comfortable chair and more plants: one large, two medium and a low group. Leave a path to reach each pot with a watering can.

## plants | Where the plants go

Keep them against the inside wall and at the two ends. The middle stays open, and so does the view. Three groups dotted around take more floor than one group with the same number of pots.

Use height instead of width. A sturdy stand lifts a small plant to eye level and leaves room below for a lantern. On windy floors, skip stands and choose a taller plant in a wide pot. The [high-floor guide](/guides/balcony-plants-high-floors) says which ones.

### What not to do

- Do not stand anything on the rail or a ledge.
- Do not put a stool, box or big pot where a child could climb up to the rail.
- Do not block the door, a drain or a vent.

## bigger | How to make it feel bigger

- **One floor covering.** A rug that nearly fills the floor joins it all together.
- **Two or three colors.** More than that looks busy in a small space.
- **Furniture you can see through.** Slats and thin legs hide less floor.
- **The same color inside and out.** Match a cushion to something in the room behind.
- **[One light at the far end.](/blog/patio-lights-without-wiring)** It draws the eye out at night.

## storage | Think about storm day now

Everything has to come inside [before a hurricane](/guides/hurricane-prep-patio-balcony). Folding chairs slide behind a sofa, and a big lounge chair does not. If you cannot say where a thing will go, do not buy it.

## start | If you only do three things

Clear the balcony completely. Put back one chair you like and one large plant. Then live with it for a week. You will know what is missing, and it is usually a small table, not another plant.

Would you rather see it before you lift anything? [Balcony decorating](/balcony-decorating-miami) starts with a picture of your own balcony. It is $350 with plants and pots, or $750 with [seating, cushions and lights](/pricing) planned too.
`, related: ['/balcony-decorating-miami', '/garden-decorator-downtown-miami', '/guides/balcony-plants-high-floors', '/blog/condo-balcony-rules-miami'],
  faq: [['What is the smallest balcony you can decorate?', 'If you can stand on it, one tall plant and a stool will change it. Send the measurements and we will tell you what fits.'], ['Should furniture face the view?', 'Only if there is room for your legs. On narrow balconies, sitting sideways is more comfortable and you still see out.'], ['How many plants fit on a small balcony?', 'Three to five in one group usually look better than ten. Your [building’s weight limit](/blog/condo-balcony-rules-miami) may decide it for you.']] },

{ path: '/blog/watering-potted-plants-miami', img: 'pots', title: 'How Often to Water Potted Plants in Miami', desc: 'How often to water potted plants in Miami in wet and dry season, how to test the soil with a finger, and what to do when you go away for two weeks.',
  h1: 'How often to water potted plants in Miami', lede: 'Your finger knows better than any schedule.',
  body: `
Push a finger an inch into the soil each morning, and water only if it feels dry. In hot, dry weather a sunny pot may need water every day, while a shady one may need it once a week. Overwatering is the most common reason potted plants die, so when you are unsure, wait a day.

## finger | The finger test

The University of Florida gives the [same advice](https://gardeningsolutions.ifas.ufl.edu/design/types-of-gardens/container-gardening/): push a finger into the soil, and do not water if it is already moist. It takes two seconds a pot.

### If you cannot tell

Lift the pot, or tilt it if it is large. A dry one feels surprisingly light. After a week or two you will know the difference without thinking.

## when | When to water

Morning is best. Leaves and soil get time to dry, which helps prevent disease. If a plant is drooping badly in the afternoon, check the soil first. Many plants droop in fierce sun and recover by evening with no help.

## seasons | Wet season and dry season

Miami has a rainy season and a dry season instead of four neat ones. Your routine should follow it.

| | Rainy months, about May to October | Drier months, about November to April |
| Pots in the open | Check daily, water after dry days | Check daily, water often |
| Pots under a roof | Water by hand all season | Water by hand |
| Main danger | Pots that stay wet | Wind and forgotten pots |
| Saucers | Empty after every storm | Empty after watering |

The common mistake is trusting the rain. A plant with thick leaves works like an umbrella, and a pot beside a wall may stay dry in a downpour. Check after a storm as well.

## how | How to water properly

1. Pour slowly onto the soil, not the leaves.
2. Go around the pot, not just in one place.
3. Stop when water runs out of the hole.
4. Wait ten minutes, then empty the saucer.

A small splash every day only wets the top. Roots stay near the surface, where it is hottest. One slow, full watering is better.

### If water runs straight through

The soil has dried out so far that it no longer takes water in. Water a little, wait ten minutes and water again. For a small pot, stand it in a bucket for half an hour and let it drain.

## which | Which pots dry out first

- Small pots before large ones
- Unglazed clay before plastic or glazed pots
- [Windy balconies](/guides/balcony-plants-high-floors) before walled patios
- New plants before settled ones
- Hanging baskets before everything else

If you water every day and hate it, the answer is [a bigger pot](/blog/pots-and-drainage), not a stricter plan.

## signs | Too much or too little?

| Sign | Likely cause |
| Crisp, brown edges and light soil | Too dry |
| Yellow, soft leaves and wet soil | Too wet |
| Drooping, but the soil is wet | Roots may be rotting. Stop watering |
| Brown on one side only | [Wind or salt](/blog/salt-tolerant-plants-near-the-bay), not water |

## fertilizer | A word about fertilizer

More is not better. The university warns that too much leaves salts that burn roots. In Miami-Dade there is a legal limit as well: fertilizer with nitrogen or phosphorus is [not allowed from May 15 to October 31](https://blogs.ifas.ufl.edu/miamidadeco/2023/05/15/may-15-miami-dades-annual-fertilizer-ordinance-goes-into-effect/). If you wonder how that applies to your pots, ask the UF/IFAS office for Miami-Dade.

## away | Going away for two weeks

1. Move pots together, in shade and out of the wind.
2. Water everything well on the morning you leave.
3. Ask someone to come twice, and leave the can and a note beside the pots.
4. Between June and November, make sure that person can also [bring things inside before a storm](/guides/hurricane-prep-patio-balcony).

Self-watering pots help too, but test them for a few weeks while you are home.

## easy | Plants that forgive you

Saw palmetto, coontie, silver buttonwood and muhly grass all cope with drought once they are settled. Heliconia does not. If you travel, build your group around the first four. Every space we decorate comes with a care page that says this for each pot, as part of [both price levels](/pricing). See [potted garden design](/potted-garden-design-miami).
`, plants: ['saw-palmetto', 'coontie', 'silver-buttonwood', 'muhly-grass'], related: ['/potted-garden-design-miami', '/blog/pots-and-drainage', '/garden-decorator-wynwood', '/guides/first-time-garden-decorating'], sources: ['container', 'choose', 'fert', 'saw', 'muhly', 'silver'],
  faq: [['Should I water in the evening?', 'Morning is better, because leaves dry faster. If a plant is bone dry at night, water the soil and keep the leaves dry.'], ['Do I need to water after rain?', 'Check first. Dense leaves, roofs and walls keep rain out of many pots.'], ['Are water-storing crystals worth it?', 'We do not count on them. A larger pot and a morning check do more.']] },
].map(x => post({ ...x, kind: 'Blog' }));

const guides = [
{ path: '/guides/first-time-garden-decorating', img: 'studio', title: 'Garden Decorating for Beginners: A Miami Guide', desc: 'A first-timer’s guide to decorating a Miami balcony, patio or front door, step by step: light, layout, plants, pots, furniture, lights and care.',
  h1: 'Garden decorating for beginners: a Miami guide', lede: 'From an empty floor to a place you use, in the order that saves you money.',
  body: `
Decorate an outdoor space in this order: decide what it is for, check light and wind, plan the layout, choose large pots, pick plants, then add furniture, lights and textiles. Most money is wasted by starting with the plants. Finish one space before you begin the next.

## purpose | Step 1: Decide what happens there

Write one sentence. “Two of us drink coffee here before work.” “Six people eat here on Sundays.” “I want it to look nice from the sofa.” Each sentence leads to a different garden.

If you wrote three sentences, choose the one that happens most often. A small space that tries to do everything ends up doing nothing well.

### Who else uses it

Think about children, dogs, cats and older relatives. They change the plants, the height of the seats and the width of the path. It is easier to plan for them now than to swap things later.

## light | Step 2: Learn your light

Take a photo from the same place at 9, 12, 3 and 5 on a clear day. Count the hours of direct sun on the floor.

| Direct sun | Call it | Plants to start with |
| 6 hours or more | Full sun | Muhly grass, blanket flower, silver buttonwood |
| 2 to 6 hours | Part shade | Firebush, cocoplum, Simpson’s stopper |
| Less than 2 | Shade | Cast iron plant, monstera, coontie |

The sun moves through the year, and new shade appears in winter when it sits lower. If you are near a line between two groups, choose plants from the shadier one that also accept sun.

## wind | Step 3: Check wind and salt

Stand outside for five minutes on a normal day. If your hair moves the whole time, treat the space as windy. Choose stiff or fine leaves and low, heavy pots. Big soft leaves need shelter.

Near Biscayne Bay, add salt to the list. The University of Florida suggests [salt-tolerant plants](https://gardeningsolutions.ifas.ufl.edu/plants/ornamentals/salt-tolerant-plants/) within about an eighth of a mile of salt water. Our [salt post](/blog/salt-tolerant-plants-near-the-bay) goes through them.

## rules | Step 4: Ask about the rules

In a condo, ask about weight, water, colors, railings and storms. In a rental, read the lease. In a house with an association, get the list for anything seen from the street. The post on [balcony rules](/blog/condo-balcony-rules-miami) has an email you can copy.

## layout | Step 5: Plan the layout

Measure the floor and draw it on paper, or mark it with painter’s tape. Then place things in this order:

1. The path from the door, kept clear.
2. The seats, for the activity in your sentence.
3. A surface within reach of each seat.
4. The tallest plant, in a corner or beside the door.
5. Everything else, against the walls.

### Two layout mistakes

The first is a ring of small pots around the edge. It makes a space look smaller and is tiring to water. The second is furniture pushed flat against every wall, like a waiting room. Pull the seats together so people can talk.

## pots | Step 6: Choose the pots

Buy fewer and larger. Bigger pots dry more slowly, stay upright and look calmer. Every one needs a drainage hole. For native shrubs, grasses and small palms, UF/IFAS in Polk County suggests [at least 14 to 16 inches](https://blogs.ifas.ufl.edu/polkco/2023/05/10/growing-native-how-to-create-a-beautiful-garden-in-a-container/).

Pick one material or one color and repeat it. Three clay pots of different sizes look planned. Three different pots look like a garage sale, however nice each one is.

[Pots and drainage](/blog/pots-and-drainage) compares clay, ceramic, resin and concrete.

## plants | Step 7: Pick the plants

Now you may go to the nursery. Take your light photos and this short recipe.

### The easy recipe

The University of Florida’s container advice uses [three roles](https://gardeningsolutions.ifas.ufl.edu/design/types-of-gardens/container-gardening/): a thriller, a filler and a spiller. One bold plant, something rounded, and something that falls over the edge. You can do that inside one large pot or across a group of three.

### Keep it to three kinds

Choose three plants and repeat them. A dozen kinds in a small space look like a shop, and each one wants different care. Plants in the same pot must like the same light and water.

### Check for pets

Coontie, sago palm, monstera and many other common plants are toxic to dogs and cats. The [pet guide](/guides/pet-safe-patio-plants) lists kinder choices.

## furniture | Step 8: Add furniture

Use what you own first. Clean it, put it in place and sit on it for a week. If it stays, buy cushions for it. If you buy new, look for three things: it dries quickly, one person can lift it, and it folds or stacks.

That last one matters here. In hurricane season [furniture has to come inside](/guides/hurricane-prep-patio-balcony), and you need to know where it will go.

## light-evening | Step 9: Light it for the evening

In summer you will use this space mostly after dark. One line of warm string lights and three low lanterns are enough for most patios. Use an outlet with GFCI protection and lights marked for outdoor use. No drilling is needed, as [our post on patio lights](/blog/patio-lights-without-wiring) explains.

## textiles | Step 10: Finish with fabric

A rug marks the edge of the room. Two cushions in one color, plus one with a pattern, are plenty. Choose outdoor fabric and give it somewhere dry to live, close to the seats. If the storage is far away, the cushions will stay in the rain.

## care | Step 11: Set up the care

Put a watering can beside the pots, not in a closet. [Check the soil with a finger](/blog/watering-potted-plants-miami) each morning until you know its rhythm. Then write one line per pot: how much light, how often water, what to do before a storm.

- Water in the morning, slowly, until it drains.
- Empty saucers, so mosquitoes cannot breed.
- Do not use nitrogen or phosphorus fertilizer in Miami-Dade from May 15 to October 31.

## budget | How to spread the money

If the budget is tight, spend in this order: large pots, one big plant, good seats, lights, then everything else. Good pots stay with you for years. Small plants grow for free.

You can also do it in two rounds. Plants and pots now, furniture in the cooler months when you use the space more.

## checklist | The one-page checklist

- One sentence about what the space is for
- Four light photos and the hours of sun
- Wind and salt checked
- Rules in writing
- A layout with a clear path
- Large pots with holes, in one color family
- Three kinds of plants, repeated
- Seats and a surface for each
- Warm, low light
- A care note and a storm plan

## help | When to ask for help

Do it yourself if you enjoy the shopping and the lifting. Ask for help if you have started twice and it still looks wrong, or if you cannot picture it. We make that picture first. [Decorating one space](/pricing) costs $350 for plants and pots, or $750 for the whole look, with every item priced on its own line. You can see all [our services](/services) or start with [your neighborhood](/garden-decorator-miami).
`, plants: ['muhly-grass', 'silver-buttonwood', 'firebush', 'cocoplum', 'coontie', 'monstera'], related: ['/services', '/pricing', '/blog/pots-and-drainage', '/blog/small-balcony-layout', '/garden-decorator-miami'], sources: ['container', 'choose', 'native', 'salt', 'fert', 'mosq'],
  faq: [['When is the best time to start in Miami?', 'You can plant in pots all year. The cooler, drier months are more pleasant for you, and new plants need less water then than in July.'], ['How many plants do I need?', 'Fewer than you think. One large, two medium and a low group are enough for most balconies and small patios.'], ['How long does it take to do it myself?', 'It depends on your space. The measuring and light photos need one day, and it is worth living with the layout for a week before you buy furniture.']] },

{ path: '/guides/balcony-plants-high-floors', img: 'balcony', title: 'Balcony Plants for High Floors in Miami: Full Guide', desc: 'Which plants survive on a high Miami balcony, how wind, sun and salt change with height, how to stop pots tipping, and what to bring in for a storm.',
  h1: 'Balcony plants for high floors in Miami', lede: 'Up high, the wind chooses the plants. You choose from what it leaves.',
  body: `
On a high Miami balcony, choose plants with stiff or fine leaves in low, wide, heavy pots. Saw palmetto, muhly grass, silver buttonwood and cocoplum are the best start for sun. Keep them against the inside wall, check your building’s weight limit, and own only what you can bring indoors.

## different | Why a high balcony is different

A balcony on the 25th floor is not a small yard in the sky. Three things change as you go up.

### Wind

Wind meets less in its way up there, and it speeds up around corners and between towers. It dries leaves and soil, tears soft foliage and pushes at anything tall. Many plants that die on balconies are not sick. They are worn out.

### Sun

With nothing around to shade you, a south or west side can be in full sun for hours, and the floor and glass send heat back up. A deep balcony, on the other hand, may never get sun at its back wall.

### Weight and access

Every pot comes up in an elevator and stands on a slab with a limit. That changes what is sensible to buy.

## test | Test your balcony in one weekend

1. Tie a ribbon to a chair and look at it several times a day. If it never hangs still, you have a windy balcony.
2. Photograph the floor at 9, 12, 3 and 5 to count hours of sun at the rail and at the wall.
3. Touch the floor at 3 in the afternoon. If it is too hot for a bare foot, it is too hot for a small pot.
4. Wipe the glass after a windy day. A white film means salt.

## plants | The best plants for the job

| Plant | Sun | Wind | Salt | Size to expect |
| Saw palmetto | Sun to shade | Very good | High | Slow, stays low for years in a pot |
| Silver buttonwood | Sun, part shade | Very good | High | Clip it to the shape you want |
| Muhly grass | Full sun | Good, it bends | Moderate | 2 to 3 feet, taller in flower |
| Cocoplum, coastal type | Sun, part shade | Very good | High | Low hedge, easy to clip |
| Beach sunflower | Full sun | Good | High | Low and spreading |
| Blanket flower | Full sun | Good | High | Low, for the front of a pot |
| Seagrape | Sun, part shade | Good, some leaves tear | High | Needs pruning and a big pot |

The salt column follows the University of Florida’s [list of salt-tolerant plants](https://gardeningsolutions.ifas.ufl.edu/plants/ornamentals/salt-tolerant-plants/). The wind notes for seagrape, cocoplum and silver buttonwood come from its plant pages too. The rest is our reading of the leaves: stiff, small or narrow ones do better.

### Our first three

If you want one simple set, take a saw palmetto as the bold plant, a clipped silver buttonwood as the round one, and muhly grass for movement. All three cope with drought once settled, and none of them minds sun.

### If your balcony is shady

Coontie and saw palmetto both accept shade. Cast iron plant is very good in shade, but its leaves are broad and we would keep it in the most sheltered spot. Coontie is toxic to dogs and cats.

## avoid | Plants to avoid up high

- **Monstera and heliconia.** Their large leaves shred in wind.
- **Tall palms.** They act like a sail and are hard to bring in.
- **Hanging baskets.** They swing, dry out and can fall.
- **Anything with heavy fruit.** You know why.

## pots | Pots that stay upright

Width matters more than weight. A pot that is as wide as it is tall is hard to tip. A tall, narrow one is easy, even when it is heavy.

### Do the sums on weight

Water weighs a little over 8 pounds a gallon. If a large pot holds eight gallons of water in its soil after rain, that is more than 65 pounds before you count the pot, the soil and the plant. Ask your building for its limit and plan well below it.

### Safer habits

- Stand pots against the inside wall and close together.
- Keep the plant no taller than about twice the height of the pot.
- Never use the rail, a ledge or a stool near the rail.
- Use a rolling base with locks if you have to move pots for storms.

The university also suggests [dollies with wheels](https://gardeningsolutions.ifas.ufl.edu/design/types-of-gardens/choosing-a-container/) for large containers. On a windy balcony, lock them or take the pot off between moves.

## layout | Where to put everything

Think in two zones. The inner half, near the wall, is for plants and seats. The outer half, near the rail, stays mostly empty. You keep the view, and nothing stands where the wind is strongest.

Put the toughest plant at the windiest end, where it shelters the others. Then the low group beside it, then the chair. Our [small balcony post](/blog/small-balcony-layout) has four layouts with measurements.

### A screen, if you want one

A row of three plants breaks wind better than a solid panel, which can catch it and fall. Ask your building before you add any screen, because it shows from outside.

## water | Watering when it is windy

Wind dries pots faster than sun does. Check every morning at first by pushing a finger into the soil. Water slowly until a little comes out of the hole, wait, and empty the saucer.

Remember who lives below. Water in small rounds so it does not run off the edge, and ask if there is a rule about hoses.

### Salt on the leaves

After a day of strong wind from the bay, [rinse the leaves](/blog/salt-tolerant-plants-near-the-bay) with a watering can in the morning. Now and then, let water run through the soil to wash salt out of it.

## furniture | Furniture for high floors

Folding chairs, a small table with a heavy base and a rug that lies flat. Skip umbrellas, light plastic chairs and anything glass. If you would not want it to hit a car, it should not live outside on the 25th floor.

## storm | Your storm plan

Hurricane season is [June 1 to November 30](https://www.nhc.noaa.gov/aboutgloss.shtml). The City of Miami says to move [hanging and potted plants indoors](https://www.miami.gov/My-Home-Neighborhood/Hurricane-Guide/Hurricane-Tree-Preparedness-Post-Storm-Maintenance). On a high floor that means every one, with no exceptions for heavy pots.

1. Measure the indoor space where pots will stand.
2. Lay plastic and old towels there first.
3. Move pots in by daylight when a hurricane watch is issued.
4. Bring in furniture, rug, lights and saucers.
5. Check the balcony drain is clear.

If it does not all fit indoors, you own too much for this balcony. The [full storm guide](/guides/hurricane-prep-patio-balcony) has more.

## first-month | The first month

New plants need time. Water more often, keep them in the calmest corner, and do not feed them yet. A few brown tips are normal after a move. If new leaves come in healthy, you have chosen well.

If one plant keeps failing in the same place, believe it. Move it, or replace it with whatever is doing best.

## help | Want to see it first?

We make a picture of your own balcony with plants that suit the floor and the direction. [Balcony decorating](/balcony-decorating-miami) is $350 for plants and pots or $750 with furniture and lights, and [items are listed separately](/pricing). If you live in a tower, read about [Brickell](/garden-decorator-brickell), [Downtown](/garden-decorator-downtown-miami) or [Edgewater](/garden-decorator-edgewater).
`, plants: ['saw-palmetto', 'silver-buttonwood', 'muhly-grass', 'cocoplum', 'beach-sunflower', 'blanket-flower'], related: ['/balcony-decorating-miami', '/condo-garden-decorating-miami', '/garden-decorator-brickell', '/blog/small-balcony-layout', '/blog/condo-balcony-rules-miami'], sources: ['salt', 'seagrape', 'silver', 'coco', 'saw', 'choose', 'nhc', 'trees'],
  faq: [['What is the best plant for a windy balcony?', 'Saw palmetto. It has stiff leaves, high salt tolerance and grows in almost any light.'], ['Can I grow herbs on a high balcony?', 'Yes, in a sheltered, sunny spot near the wall. Use one wide pot instead of many small ones, and expect to water often.'], ['How heavy is a big planter?', 'It varies a lot with size and how wet the soil is. The water alone adds over 8 pounds a gallon, so ask your building for its limit first.'], ['Do balcony plants attract bugs?', 'Healthy plants attract few. Standing water in saucers is the usual cause of mosquitoes, so empty them.']] },

{ path: '/guides/hurricane-prep-patio-balcony', img: 'condo', title: 'Hurricane Prep for Your Patio, Balcony and Pots', desc: 'How to get a Miami patio or balcony ready for a hurricane: what to do in spring, at a watch and at a warning, where pots go, and how to clean up.',
  h1: 'Hurricane prep for your patio, balcony and pots', lede: 'Every chair, pot and lantern needs a place to go before there is a name on the map.',
  body: `
Bring every pot, chair, cushion, light and ornament indoors before the wind arrives, and start when a hurricane watch is issued. A watch comes about 48 hours before tropical-storm-force winds are expected, and a warning about 36 hours before. Decide now where each thing will go, because that is what slows people down.

## official | Follow the officials first

This guide is about pots and patio furniture. For evacuation zones, shutters, supplies and shelters, follow Miami-Dade County and the City of Miami. If you are told to leave, leave. No plant is worth staying for.

## dates | The dates and words to know

The Atlantic hurricane season runs from [June 1 to November 30](https://www.nhc.noaa.gov/aboutgloss.shtml). The National Hurricane Center uses two words that people mix up.

| | What it means | Issued about | On your patio |
| Hurricane watch | Hurricane winds are possible | 48 hours before storm-force winds | Start moving things in |
| Hurricane warning | Hurricane winds are expected | 36 hours before storm-force winds | Finish today |

The timing is counted to tropical-storm-force winds because it is hard and dangerous to work outside once they start. So your deadline is that wind, not the eye of the storm.

## why | Why everything loose must go

The county’s guide asks people to [bring in anything that could become airborne](https://www.miamidade.gov/hurricane/library/guide-to-hurricane-readiness.pdf). A chair on a balcony is a danger to your own windows and to everyone below. The city names [patio furniture and plants](https://www.miami.gov/My-Home-Neighborhood/Hurricane-Guide/Before-a-Storm/Prepare-your-Home-or-Business) in its own list of things to bring inside.

## spring | In May, before the season

This is the part that makes storm day short.

### Make a list and a map

Write down everything that lives outside. Next to each thing, write where it will go. “Four pots: bathtub. Two chairs: behind the sofa. Cushions: hall closet.” If you cannot fill in a line, get rid of the thing or buy a folding one.

### Test the heavy things

Try to move your largest pot. If you cannot, put it on a wheeled base now, or arrange a helper. Measure your door as well. A pot that came in before the sliding door was fixed may not fit through it.

### Trim and check

- Trim dead leaves and broken stems on potted plants.
- Ask a licensed tree service about any tree near the house, well before a storm.
- Clear the balcony or patio drain.
- Put a roll of plastic sheeting, old towels and gloves in one box.

## watch | When a watch is issued

Work from light to heavy. Light things fly first and are quick to carry.

1. Cushions, rugs, lanterns, tools and toys
2. [String lights](/blog/patio-lights-without-wiring), unplugged, dried and coiled
3. Hanging plants and small pots
4. Chairs and small tables
5. Umbrellas and their bases
6. Large pots
7. Saucers, pot feet, hooks and anything you forgot

Then stand at the door and look again. The usual leftovers are the doormat, the watering can and the wind chime.

### Where pots go indoors

Lay plastic first. The bathtub and shower take pots that drip. Keep them off wood floors and away from doors you may need. Two or three days in low light will not hurt most plants, so do not worry about windows.

Do not water before you bring them in. Dry soil is lighter and cleaner.

## warning | When a warning is issued

You should be finishing, not starting. Check the drain once more, close up as your building or family plan says, and stay in. Do not go out in the wind to rescue a plant.

## cannot-move | If a pot is too heavy to move

First try again with help, because indoors is where it should be. On a balcony there is no second choice: ask your building what to do, and do it well before the watch.

At ground level, a very heavy pot that cannot come in is safer lying on its side than standing, pushed against the most sheltered wall, away from glass and tied so it cannot roll. Use this as the last resort. A garage or a neighbor’s hall is better.

### Do not use the pool

You may hear that you should throw furniture into the pool. We would not. It can damage the pool and the furniture, and you then have to fish it out in dirty water.

## condo | Balconies and condos

- Ask in spring what your association expects, and by when.
- Do not assume staff will clear your balcony.
- If you travel in the season, clear the balcony before you go or give someone a key.
- Do not lock heavy items to the railing. The rail is there for people.
- Never run a generator on a balcony. The county warns against that directly.

## hotels | Hotels and shared decks

Give one person the storm page. It should say what comes in, in what order, where it goes and who carries it. Practice it once in May. Fewer, matching pots make this much faster, as our [hotel page](/hotel-garden-decorating-miami) explains. The [pool deck guide](/guides/hotel-pool-deck-plants) has a storm list for staff.

## after | After the storm

Wait for the all-clear. Then look before you touch.

1. Check for broken glass, loose railings and hanging branches.
2. Stay far away from any fallen wire, and report it.
3. Empty everything that holds water. Mosquitoes breed in it.
4. Sweep and rinse the floor before you put anything back.

### Bringing the plants back

Do not put them straight into full sun. Give them a day or two in bright shade. Rinse the leaves with fresh water, because storm wind carries salt a long way. Cut off broken stems with a clean blade, and wait before you cut anything that is only brown. Many plants push out new leaves within weeks.

Hold the fertilizer. A stressed plant cannot use it, and Miami-Dade bans fertilizer with nitrogen or phosphorus until October 31 in any case.

## design | Design for the next one

The best storm plan is a garden that packs up quickly. When we plan a space, we ask three things about every item.

- Can one or two people carry it?
- Does it fold, stack or roll?
- Is there a place for it indoors?

If the answer is no three times, it does not go on the list. A few tough plants also recover better than many soft ones. Saw palmetto, silver buttonwood and cocoplum all [cope with wind and salt](/blog/salt-tolerant-plants-near-the-bay).

## page | Copy this storm page

- **Where we store it:** room by room
- **Order:** light, medium, heavy
- **Who helps:** two names and phone numbers
- **Box:** plastic, towels, gloves, tape
- **Building contact:** name, phone, deadline
- **After:** drain, water, glass, rinse

Tape it inside a cupboard. Every space we decorate comes with a storm page like this, at [both price levels](/pricing), $350 and $750. You can start with your [balcony](/balcony-decorating-miami) or your [patio](/patio-decorating-miami).
`, plants: ['saw-palmetto', 'silver-buttonwood', 'cocoplum'], related: ['/balcony-decorating-miami', '/condo-garden-decorating-miami', '/hotel-garden-decorating-miami', '/blog/condo-balcony-rules-miami', '/guides/balcony-plants-high-floors'], sources: ['nhc', 'county', 'city', 'trees', 'fert', 'mosq'],
  faq: [['When should I bring my plants in?', 'When a hurricane watch is issued, about 48 hours before tropical-storm-force winds are expected. Earlier is better if you have many pots or live high up.'], ['Can I leave big pots on the balcony?', 'No. The City of Miami says to move potted plants indoors. If you cannot move one, solve that in spring with wheels, a helper or a smaller pot.'], ['How long can plants stay indoors?', 'A few days is fine for most. Keep the soil barely moist, and return them to bright shade before full sun.'], ['Should I lay my pots down?', 'Only at ground level, only if they are too heavy to bring in, and only in a sheltered spot where they cannot roll.']] },

{ path: '/guides/renters-patio-balcony', img: 'home', title: 'Decorating a Rental Patio or Balcony: No Drilling', desc: 'How renters in Miami can decorate a patio or balcony without drilling: lease checks, floors, privacy, lights, plants that move, and moving-day tips.',
  h1: 'Decorating a rental patio or balcony without drilling', lede: 'Everything stands on the floor, and everything leaves with you.',
  body: `
You can decorate a rental patio or balcony fully without drilling a hole. Use freestanding pots, folding furniture, an outdoor rug and plug-in or battery lights. Read your lease first, take photos of the empty space, and buy things that will fit your next home too.

## lease | Read the lease first

Look for words such as balcony, patio, alterations, plants, grills and lights. If it says nothing, ask by email and keep the answer. In a condo, the [association’s rules apply to tenants](/blog/condo-balcony-rules-miami) as well, so ask your landlord for a copy.

### Questions for your landlord

- May I keep plants and furniture outside?
- Is there a weight limit on the balcony?
- May I use removable hooks on the wall?
- Is there an outdoor outlet, and does it work?
- What has to come inside before a storm?

### Take photos before you begin

Photograph the floor, walls and railing while they are empty, with the date showing. Stains and rust marks are the usual reason for arguments about a deposit.

## floor | Start with the floor

Ugly tile or stained concrete is what makes most rentals look sad. You cannot change it, but you can cover it.

| Option | Good for | Watch out for |
| Outdoor rug | Most patios and balconies | Lift it to dry after heavy rain |
| Click-together deck tiles | Flat, even floors | Water and dirt trapped underneath |
| Nothing, but very clean | Nice old tile | Scrub it well first |

Do not glue anything. Do not cover a drain. If you use tiles, leave a gap around the edge and lift a few each month to clean below.

## privacy | Privacy without a fence

You do not need to hide the whole side. You need to block one line of sight, from the neighbor’s window to your chair. Sit down and find it.

1. Move the chair first. A quarter turn often fixes it.
2. Put one tall plant exactly in that line.
3. If you need more, use two or three in a row.

Cocoplum and Simpson’s stopper make a leafy screen in sun or part shade. Leave space for air and for the person who has to read the meter. Do not tie a screen to a railing unless the building allows it, since wind can turn it into a sail.

## plants | Plants that move well

You want plants that stay healthy in the same pot for years and survive a ride in a van.

- **Coontie:** low, slow and tidy. [Toxic to pets](/guides/pet-safe-patio-plants).
- **Saw palmetto:** slow and tough, so it will not outgrow you soon.
- **Silver buttonwood:** clip it to stay small.
- **Muhly grass:** light, and easy to divide and share.
- **Cast iron plant:** also happy indoors, if your next place has no balcony.

Skip vines that cling to walls. They mark the paint, and you cannot take them with you. UF/IFAS says many [native plants adapt well to containers](https://blogs.ifas.ufl.edu/polkco/2023/05/10/growing-native-how-to-create-a-beautiful-garden-in-a-container/), even in an apartment or condo.

## pots | Pots a renter should buy

Buy medium pots, about 14 to 18 inches, unless you have a ground-floor patio and a friend with a truck. They are big enough for most plants and one person can move them on a small cart.

### Protect the floor

Clay and wet soil leave rings. Put pots on feet, with a tray that you empty after watering. On light stone or wood, add a piece of outdoor mat under the feet.

### Spend here, save there

Good pots and good chairs come with you, so they are worth the money. A rug or a cushion will be tired in a few years, so buy a simple one.

## walls | Walls you cannot touch

Lean, stand or drape instead of fixing.

- A tall plant in front of a stained patch
- A ladder shelf standing on the floor, at ground level only and out of the wind
- A freestanding trellis planted inside a heavy pot
- A bench with a bright cushion, which pulls the eye down

On a high balcony, forget the ladder shelf. It can blow over.

## lights | Lights without an electrician

String lights on removable outdoor hooks, plus battery lanterns, are enough. Plug into an outdoor outlet with GFCI protection, the kind with test and reset buttons. If it does not work, that is a repair for your landlord. Our post on [lights without wiring](/blog/patio-lights-without-wiring) covers hooks and cords.

## furniture | Furniture that fits the next place

Folding chairs and a round table fit almost anywhere. A large corner sofa fits exactly one patio, and you are about to leave it. Before you buy, ask three questions: Can I carry it alone? Does it fold or stack? Would I use it indoors?

## neighbors | Shared patios and courtyards

If others use the space, agree on it first. Decide who waters, what may stay outside and who clears up before a storm. Keep walkways, exits and meters free. One tidy group of large pots gets fewer complaints than twenty small ones.

This comes up a lot in older small buildings, such as those in [Little Havana](/garden-decorator-little-havana).

## storm | Storms, for renters

Your things are your job. Do not wait for the landlord. Bring in pots, furniture, rug and lights when a hurricane watch is issued, and know beforehand where they will stand. The [storm guide](/guides/hurricane-prep-patio-balcony) has a list to copy.

## moving | Moving day

1. A week before, stop feeding and trim the plants lightly.
2. Two days before, water. Then let the pots drain, so they travel damp and not dripping.
3. Pack large plants last and unload them first.
4. Wrap clay pots in blankets and stand them upright.
5. At the new place, keep plants in bright shade for a week.

Scrub the old floor, compare it with your first photos and take new ones.

### If you move out of Florida

Some states limit which plants may be brought in, especially citrus. Check the rules of the state you are going to, or give your plants to a friend here.

## plan | A simple plan for this weekend

- Empty the space and scrub the floor.
- Lay one rug.
- Put back the best chair and a table.
- Add one tall plant and two medium ones, all in one group.
- Place two lanterns.

Stop there and use it for a week.

## help | If you want it done for you

Nothing we do is drilled or glued. We need your lease rules, three photos and rough measurements. Decorating one space is [$350 with plants and pots, or $750 for the full look](/pricing), and everything on the list belongs to you. See [balconies](/balcony-decorating-miami) and [patios](/patio-decorating-miami).
`, plants: ['saw-palmetto', 'silver-buttonwood', 'muhly-grass', 'cocoplum', 'simpsons-stopper', 'coontie'], related: ['/balcony-decorating-miami', '/patio-decorating-miami', '/garden-decorator-little-havana', '/blog/patio-lights-without-wiring', '/blog/small-balcony-layout'], sources: ['native', 'castiron', 'coontie', 'esfi', 'nhc'],
  faq: [['Can my landlord charge me for plant stains?', 'It depends on your lease and the damage. Use feet and trays, and keep dated photos from before you moved in.'], ['Can I use adhesive hooks on stucco?', 'Often they do not hold on rough surfaces. Test one for a day, and ask first, because removing it can lift paint.'], ['Should I ask before I put plants on my balcony?', 'Yes, by email. Buildings have different rules on weight and water, and a written yes protects you.']] },

{ path: '/guides/pet-safe-patio-plants', img: 'home', title: 'Pet-Safe Patio Plants for Miami (and Ones to Avoid)', desc: 'Patio plants the ASPCA lists as non-toxic to dogs and cats, common Miami plants that are dangerous, and how to set up a patio that suits your pets.',
  h1: 'Pet-safe patio plants for Miami, and the ones to avoid', lede: 'Some of the most popular plants in Miami can make a dog or cat very ill.',
  body: `
For a patio with pets, start with areca palm, parlor palm, Boston fern, cast iron plant, calathea and neoregelia bromeliads. The ASPCA lists all of them as non-toxic to dogs and cats. Keep sago palm, coontie, oleander and desert rose out completely, because they can kill.

## emergency | If your pet has eaten something

Do not wait for signs. Call your vet or an emergency animal hospital right away. In the United States you can also call the [ASPCA Animal Poison Control Center](https://www.aspca.org/pet-care/aspca-poison-control) at (888) 426-4435. It is open at all hours, and a fee may apply.

Take a photo of the plant, or bring a piece in a closed bag. Do not make your pet vomit unless a vet tells you to.

This guide is general information, not veterinary advice.

## what | What “non-toxic” means

It means the plant is not known to poison that animal. It does not mean it is food. Any leaf can upset a stomach if a dog eats enough of it, and stiff leaves can hurt a mouth.

It also applies only to the exact plant. Common names are used loosely, and two “palms” can be complete opposites. Always check the Latin name on the label.

## safe | Plants the ASPCA lists as non-toxic

| Plant | Latin name | Light on a patio | Use it for |
| Areca palm | Dypsis lutescens | Bright shade to sun | Height and a soft screen |
| Parlor palm | Chamaedorea elegans | Shade | A small palm for a table or corner |
| Boston fern | Nephrolepis | Bright shade | Filling a low pot |
| Cast iron plant | Aspidistra elatior | Filtered to deep shade | The dark corner |
| Calathea | Calathea species | Shade, no wind | Patterned leaves |
| Neoregelia bromeliad | Neoregelia species | Depends on the kind | Color without flowers |
| Spider plant | Chlorophytum comosum | Bright shade | Spilling over an edge |

Those pages cover dogs and cats only. If you have a rabbit, a parrot or a tortoise, ask your vet, because the answers can differ.

### Two notes for Miami

Bromeliads hold water in their cups. It can breed mosquitoes, and a dog may drink it, so rinse the cups often. Calathea dries out in wind, so give it a walled patio and not a balcony on the 20th floor.

## avoid | Plants to keep out

| Plant | How serious | Why it matters here |
| Sago palm | Can kill. Liver failure | Sold everywhere, looks like a small palm |
| Coontie | Can kill. The seeds are worst | A popular Florida native |
| Oleander | Can kill. All kinds of pets | Common hedge near the coast |
| Desert rose | Can kill. Affects the heart | A favorite in pots |
| Lantana | Toxic to dogs and cats | Sold for butterflies |
| Monstera | Painful mouth and vomiting | The classic big-leaf plant |
| Golden pothos | Painful mouth and vomiting | Trails out of many patio pots |

### Sago palm and coontie

Neither one is a true palm. Both are cycads. The listed effects are vomiting, bruising and liver failure, and one or two coontie seeds can be fatal. We like coontie a lot, and we leave it off the list in any home with a dog or cat.

If you have one already, move it out of reach today and give it to someone without pets. Pick up fallen seeds, even under a bed.

### If you love big leaves

Monstera is out, and so are many of its relatives, such as dieffenbachia, philodendron and peace lily. Use cast iron plant and calathea for [broad leaves in shade](/blog/shade-plants-miami-patio), or areca palm for height.

## unlisted | Plants with no clear answer

No list covers every Florida plant. Not finding a name there does not prove that it is safe. For something you cannot find, ask your vet or choose a listed one. Do not rely on a shop sign that says “pet friendly.”

For hibiscus, the entry is about one species, rose of Sharon. The tropical hibiscus sold in Miami is a different plant, so ask before you assume.

## layout | Set up the patio for your pet

Plants are only one part of it.

### For dogs

- Leave their usual route open. A dog runs along the fence whether or not there is a pot in the way.
- Use wide, heavy pots that a tail cannot knock over.
- Put a raised bed or mat in shade, with water beside it.
- Cover open soil with large, smooth stones if they dig.

### For cats

- Give them one high, safe place to sit, away from any railing.
- Offer a pot of cat grass, so they chew that and not your fern.
- On a balcony, never leave a cat alone. Ask your building about netting.

### Hot floors

Paving and dark tile can burn paws in the afternoon. Put your hand on the floor and hold it there. If you cannot keep it down, your dog should not stand there.

## products | It is not only the plants

- **Cocoa mulch** smells sweet and can poison dogs. Do not use it.
- **Fertilizer, bone meal and pest products** belong in a closed cupboard.
- **Slug and snail bait** can be deadly. Leave it out of a pet’s garden.
- **Standing water** in saucers can be dirty. Empty them.
- **[String light cords](/blog/patio-lights-without-wiring)** are toys to a puppy. Run them high.

## sun | Can I have flowers and sun as well?

Most of the plants above like shade. For a sunny patio, areca palm copes once it has settled in, and many growers sell neoregelias for bright light. For anything else, take a photo of the label, look the Latin name up, and buy it after.

A sunny patio can also get its color from cushions, pots and one good umbrella. No pet was ever poisoned by a yellow cushion, although some were eaten.

## recipe | A simple pet-friendly patio

1. Two areca palms in large pots behind the seats
2. Three cast iron plants in pale pots along the shady wall
3. A low bowl with a Boston fern beside the step
4. A raised dog bed in the shade
5. Lanterns with LED candles, never real flames

## check | Check what you already have

Walk around with your phone and photograph every plant and its label. Look each one up by Latin name. Do this for the neighbor’s hedge too, if your dog can reach it. It takes an hour, and you only do it once.

## help | Tell us who lives there

If you ask us to decorate, say which animals you have and what they like to chew. We check every plant before it goes on yours. [Decorating one space](/pricing) is $350 or $750, with plants and pots priced separately. Families often start with the [patio](/patio-decorating-miami) or the [front door](/front-door-decorating-miami).
`, related: ['/residential-garden-decorating-miami', '/patio-decorating-miami', '/blog/shade-plants-miami-patio', '/garden-decorator-coral-way', '/guides/first-time-garden-decorating'], sources: ['apcc', 'areca', 'parlor', 'boston', 'cast', 'calathea', 'neo', 'spider', 'sago', 'coontie', 'oleander', 'desert', 'lantana', 'monstera', 'pothos'],
  faq: [['Is sago palm really that dangerous?', 'Yes. Liver failure and death are among the listed effects. It should not be anywhere a dog or cat can reach.'], ['Are areca palms safe for cats?', 'The ASPCA lists areca palm as non-toxic to cats and dogs. A cat that eats a lot of any leaf may still vomit.'], ['Is coontie safe for pets?', 'No. It is toxic to dogs, cats and horses, and the seeds are the most dangerous part.'], ['Are bromeliads safe?', 'The ASPCA lists neoregelia as non-toxic to dogs and cats. Check the exact name for other kinds.']] },

{ path: '/guides/hotel-pool-deck-plants', img: 'hotel', title: 'Hotel Pool Deck Plants and Pots: A Miami Guide', desc: 'How to choose plants and pots for a Miami hotel pool deck: clear routes, less litter in the water, sun and salt, staff care and a storm plan.',
  h1: 'Hotel pool deck plants and pots: a Miami guide', lede: 'It has to look good at noon, at night and after 200 wet towels.',
  body: `
On a hotel pool deck, use a few large matching pots, one or two tough plants, and wide clear routes. Silver buttonwood, saw palmetto and cocoplum handle sun, wind and salt with little fuss. Keep plants that drop leaves, thorns or fruit away from the water and from bare feet.

## job | Decide what the plants must do

Plants on a pool deck have jobs. Give each group one of these, or leave it out.

- **Mark a zone.** Quiet end, family end, bar.
- **Give privacy.** Between loungers, or in front of ground-floor rooms.
- **Hide something.** Towel bins, pumps, service doors.
- **Make the photo.** One spot where guests will want to stand.

If a pot does none of these, it is in the way.

## routes | Keep the routes clear

Before you place a pot, mark the ways people move: rooms to pool, pool to bar, elevator to loungers, and every exit.

### Widths

The federal accessibility standards set [36 inches of clear width](https://www.ada.gov/law-and-regs/design-standards/2010-stds/) as the minimum for walking surfaces, with some exceptions. That is a legal floor and not a comfortable width. Two people with towels, or a housekeeping cart, need more. Allow for pots that get pushed and leaves that lean out.

### What must never be blocked

- Exits, gates, stairs and ramps
- Pool lifts and the space beside them
- Safety equipment, signs and depth markings
- Lifeguard or staff sight lines across the water
- Drains and pump access

Ask your fire marshal, pool operator or accessibility adviser to walk the plan before anything is delivered. We decorate. We do not certify a layout.

## plants | Plants that suit a pool deck

| Plant | Why it works | Watch out for |
| Silver buttonwood | Pale, tidy, takes salt and wind | Needs clipping |
| Saw palmetto | Strong shape in almost any light | Leaf stems have small teeth, so keep it off the path |
| Cocoplum | Glossy hedge at knee height | Drops some fruit |
| Muhly grass | Soft movement, pink in fall | Fine bits blow, so not at the pool edge |
| Beach sunflower | Yellow flowers in full sun | Spreads and attracts bees |
| Seagrape | Big round leaves, takes sea air | Large leaves fall and break down slowly |

The University of Florida lists all six as [salt tolerant](https://gardeningsolutions.ifas.ufl.edu/plants/ornamentals/salt-tolerant-plants/) to some degree, and [our salt post](/blog/salt-tolerant-plants-near-the-bay) says how much each one takes. Splashes from a chlorinated or salt pool are a different matter, so keep every pot a few steps back from the edge.

### Leave these out

- **Oleander and desert rose:** both are poisonous.
- **Bougainvillea and agave:** thorns and spikes at the height of a child.
- **Palms with heavy fronds or fruit:** a risk above loungers.
- **Flowers that bring many bees** beside a snack bar.

## pots | One pot, repeated

Choose a single pot in two sizes and use it everywhere. The deck looks designed, and a broken one is replaced in a day. Order one or two spares at the start.

### What to look for

1. Wide and heavy enough that a guest cannot drag it.
2. A color that hides sunscreen marks, so not pure white.
3. No sharp edges.
4. [A drainage hole](/blog/pots-and-drainage), with a plan for where the water goes.
5. A base that a pallet jack or dolly can lift.

On a roof or raised deck, get the weight limit from the building engineer first. Wet soil is heavy, and a row of planters is a long line of weight.

## placing | Where to place them

### Between loungers

One pot between each pair of loungers gives privacy and leaves a place for a drink. Keep the plant at about seated eye height. Guests want to feel private, and staff still need to see.

### At the corners

Group three pots at each corner of the deck, tallest at the back. That frames the pool in every photo and leaves the long sides open.

### At the entrance

A matched pair marks the way in from the building. If guests ask reception where the pool is, start here.

## photo | Make one place for the photo

You do not need ten beautiful corners. Make one that is very good: a colored wall, a bench, two large pots and soft light in the evening. Point it away from other guests, so nobody is in the background who does not want to be.

## light | Light for the evening

[Low and warm light](/blog/patio-lights-without-wiring) works best. Place battery lanterns with LED candles beside pots, away from walkways. Any plug-in or wired light near a pool has strict electrical rules, so leave that to a licensed electrician. We do not do wiring.

No glass lanterns on a pool deck. Broken glass in or near the water can close it.

## staff | Make it easy for staff

A plan fails when only one person knows it. Give the team one page.

| When | What | Who |
| Every morning | Check soil, [water dry pots](/blog/watering-potted-plants-miami) before guests arrive | Pool team |
| Every day | Lift leaves and trash out of pots | Pool team |
| Every week | Turn pots a quarter, wipe the rims | Groundskeeping |
| Every month | Clip, replace anything tired | Groundskeeping |
| May | Storm practice | Manager |

Water in the morning so the deck is dry when people come out barefoot. Empty saucers, because standing water breeds mosquitoes.

### Fewer kinds, fewer mistakes

If every pot holds the same plant, every pot gets the same care. Two kinds are fine. Eight kinds need a gardener.

### Fertilizer

Miami-Dade restricts fertilizer with nitrogen or phosphorus from [May 15 to October 31](https://blogs.ifas.ufl.edu/miamidadeco/2023/05/15/may-15-miami-dades-annual-fertilizer-ordinance-goes-into-effect/). Ask your landscape contractor how the rules apply to a business, and choose plants that need little.

## storm | The storm page

A pool deck holds a lot of loose things. Decide in spring where each one goes, and who takes it.

1. Cushions, towels, signs and lanterns
2. Umbrellas and side tables
3. Loungers, stacked and stored
4. Small pots
5. Large pots, on dollies

Start when a hurricane watch is issued, about [48 hours before storm-force winds](https://www.nhc.noaa.gov/aboutgloss.shtml) are expected. Count how long it takes in a practice run. If the answer is longer than one shift, you have too many pots. The [hurricane guide](/guides/hurricane-prep-patio-balcony) has the full list.

## test | Start with one corner

You do not have to do the whole deck. Set up one corner, then watch it for a few weeks. Do guests choose those loungers first? Do the pots stay where you put them? Does the morning team manage the watering? Then repeat what worked.

## cost | How we price it

Each area counts as one space: a pool deck, a terrace, an entrance. It is $350 for mid-level or $750 for full decorating per space, with pots, plants and furniture on [their own lines](/pricing). Tell us how many areas you have, and you get them all on one page. More about [hotel garden decorating](/hotel-garden-decorating-miami).
`, plants: ['silver-buttonwood', 'saw-palmetto', 'cocoplum', 'muhly-grass', 'beach-sunflower', 'seagrape'], related: ['/hotel-garden-decorating-miami', '/patio-decorating-miami', '/garden-decorator-downtown-miami', '/blog/salt-tolerant-plants-near-the-bay', '/guides/hurricane-prep-patio-balcony'], sources: ['ada', 'salt', 'silver', 'saw', 'coco', 'seagrape', 'oleander', 'desert', 'fert', 'nhc'],
  faq: [['Which plants drop the least mess near a pool?', 'Saw palmetto and clipped silver buttonwood are among the tidier ones. Keep any plant a few steps back from the edge.'], ['How many pots does a pool deck need?', 'Fewer than most decks have. Start with three at each corner and one between pairs of loungers, then stop and look.'], ['Can you work outside guest hours?', 'Tell us your quiet hours and busy days, and we plan the setup around them.']] },
].map(x => post({ ...x, kind: 'Guide' }));

// The newer pages carry a quick summary and key takeaways. md() marks the first paragraph as the answer, so the summary goes through it too
const newer = ({ quick, keys, ...x }) => ({ created: '2026-12-30', updated: '2026-12-30', ...x, alt: alts[x.img], body: md(x.body), faq: faqs(x.faq), sources: x.sources.map(k => Array.isArray(k) ? k : S[k] || (() => { throw new Error('no source ' + k); })()),
  summary: `<div class="keys"><h2 id="summary">Quick summary</h2>${md(quick)}<h3>Key takeaways</h3><ul>${keys.map(k => `<li>${k}</li>`).join('')}</ul></div>` });
export const niches = places.map(x => newer({ ...x, body: x.body + (depth[x.path]?.text || ''), faq: [...x.faq, ...(depth[x.path]?.faq || [])] }));
export const posts = [...blog, ...[...guides, ...howto.map(newer)], ...questions.map(newer)];
// Pages that name this one as related, so every link works in both directions
export const back = (path, not = []) => [...posts, ...niches].filter(p => p.summary && p.related.includes(path) && !not.includes(p.path)).map(p => p.path);
