# Patio Fronda

The website of a garden decorating studio in Miami. Plain HTML, no framework.

## Put it online

Vercel builds the site from this repository: every push to `main` updates it. Its settings are in `vercel.json`. For any other host, run `node build.mjs` and upload everything inside `dist/`.

## Change something

Edit the files in `content/`, `static/` or `site.config.json`, then push. To look at it first, run `node build.mjs preview` and open `preview/index.html`. There is nothing to install, only Node 18 or newer.

| Setting in `site.config.json` | What it does |
| --- | --- |
| `siteUrl` | The address used in the canonical link and the sitemap. Set to the live domain. If the domain changes, change it here too. |
| `formEndpoint` | Where the contact form sends. Until you fill it in, the form opens an email instead. |
| `email`, `phone` | Shown in the footer and on the AI pages once filled in. The phone must be +1 and 10 digits. With an email and no `formEndpoint`, every yellow button and the form open an email to that address with the request already started. |
| `address`, `mapEmbed` | Empty until the Google Business Profile is ready. Write the address exactly as it is there: it then shows in the footer, on the contact page and in the data for search engines. `mapEmbed` is the `https://www.google.com/maps/embed?...` address from Share, Embed a map. The map then shows on the home and contact pages. |
| `hours` | Opening hours, shown in the footer, on the AI pages and in the data for search engines. |
| `social` | Your profile links. An icon shows in the footer once its link is filled in. The link also goes into the data for search engines and the AI pages. |
| `updated` | Change the date when you change the content. |
| `prices` | `mid` and `full`, in dollars. They change on every page, and in the data for search engines. |
| `founder` | The name on the founder page. |
| `nearby` | The cities outside Miami where you work. They show in the footer, on the AI pages and in the data for search engines. Sentences that name them are in `content/areas.mjs`, `content/inner.mjs` and `content/pages.mjs`. |

After it is live, add the site to Google Search Console and submit `/sitemap.xml`.

## Pages

`content/pages.mjs` holds the home page and `content/inner.mjs` holds all the others: the services page, seven service pages, pricing, founder, contact and the not-found page. Each service is one entry in the `services` list there. A new one also needs a line in the menu lists at the top of `build.mjs`. The sitemap, footer and links follow by themselves.

The Miami area pages are in `content/areas.mjs` and the cities next to Miami in `content/cities.mjs`. `content/depth.mjs` holds the longer text, extra questions, review and area links of the service and area pages, and `content/reviews.mjs` the client reviews. Titles of service and area pages follow one pattern: Best, service, place, Patio Fronda, more search words. The most important words come first, because Google cuts long titles. The blog posts and guides are in `content/posts.mjs`. `content/library.mjs` turns both into pages. To add a post, copy an entry in `posts.mjs`; the blog page, sitemap and AI text files pick it up. Link it from a few related pages too: `related` in both files, `near` for neighborhoods and `reads` for services.

`content/ai.mjs` makes `/ai`, a fact sheet for AI assistants, and its text versions `/llms.txt` (short) and `/llms-full.txt` (everything, taken from the pages themselves). `/llm` leads to `/ai`, and `/llm.txt` and `/llm-full.txt` show the same files: see `vercel.json`.

`renders/photo/services.py` draws the condo, home, hotel and founder pictures, and `service_images.py` saves them for the web.

## Data for search engines

`content/schema.mjs` writes schema.org data (JSON-LD) into the `<head>` of every page, one block for each kind. The home page also carries the services, prices, neighborhoods, guides and blog, and links to the data of every other page. It reads the settings and the pages themselves, so when you change a price, a question or a post, the data changes too. There is nothing to edit twice.

| Type | Where | Comes from |
| --- | --- | --- |
| `HomeAndConstructionBusiness` (the studio) and `WebSite` | Every page | `site.config.json`. The founder (`Person`) and the city (`City`) are part of it |
| `WebPage`, or `CollectionPage`, `ProfilePage`, `AboutPage` | Every page except not-found | Title, description and dates of the page. `pageType` picks the kind |
| `BreadcrumbList` | Every page except home and not-found | The page's place in the menu |
| `Service` with two `Offer`s | Services, pricing and areas | The service and area entries, and the price cards |
| `OfferCatalog` | Pricing | The two price cards |
| `FAQPage` | Every page with questions | The questions on the page, word for word |
| `BlogPosting`, `Article`, `Blog` | Posts, guides and the blog page | `content/posts.mjs` |
| `ItemList` | Services, guides, the Miami page and `/ai` | The lists on those pages |
| `Place` | Neighborhood pages | `content/areas.mjs` |
| `ImageObject` | Pages with a main picture | The picture and its alt text |
| `VideoObject` | Home and services | The `videos` list in `content/schema.mjs`. Add a line there for a new video |

Only put in what visitors can see on the site. A new neighborhood can get its Wikipedia and Wikidata pages in the `wiki` list, once you have checked them.

## Folders

- `content/` the words and plant data
- `static/` styles, scripts, fonts, images and videos
- `dist/` and `preview/` are made by the build and are not kept in the repository
- `renders/photo/` the Blender code for the garden scenes and videos. It needs `pip install bpy opencolorio pillow numpy opencv-python-headless`, plus the free Poly Haven models it names, in a folder set as `ASSETS`. `scenes.py` draws the pictures, `layers.py` draws the video layers, `assemble.sh` puts the videos together
- `images.py` turns renders and photos into web images
- `share-images.js` makes the logo and share image

## Pictures

The garden scenes and videos are original 3D renders, built with CC0 models, materials and skies from [Poly Haven](https://polyhaven.com). Credit is not required, and the page does not show any. The plant photos are public domain (CC0) from iNaturalist. Fonts are under the SIL Open Font License.

## Promises and reviews

"What you can count on" on the home page is the `sure` list in `content/pages.mjs`. Only list what every client gets. "What clients say" is the `reviews` list in `content/reviews.mjs`. Use real customers' own words, with their permission.

## Movement

The scrolling effects live in the `Movement` part of `static/style.css` and the `if (!calm)` part of `static/app.js`. They only switch on for people who have not asked their device for less motion. Without them, or without JavaScript, the page shows everything, finished and still.

"How a project runs" is built from single see-through pictures in `static/img/patio/`: each item, its shadow, and one white sketch. `renders/photo/web_layers.py` makes them from the output of `layers.py`. The pots standing on the page come from `cutouts.py` and `web_cutouts.py`. Their positions are in `content/layers.json` and `content/cutouts.json`.

Everything moves a little and slowly: things fade in over a few pixels, and pictures hardly zoom. Keep it that way: `--ease` in `static/style.css` is the one curve, and nothing should travel more than about 15 pixels.

Links, menu items and rows with a line under them all answer the mouse. Text links redraw their line, rows turn their line green, and the menus get a soft pink highlight. In the wide menu that highlight is one element, `.glide`, which slides from link to link.

## Phones

Below 760 px the long lists (spaces, reviews, balcony reasons, paper sheets, plants) are rows that swipe sideways: give a list the class `swipe` and it joins them, with its progress bar. The menu bar slides away while you read down and returns when you scroll up. Phones held sideways have their own rules, marked in `static/style.css`.

Phones download their own crops, not the computer pictures. `phone_images.py` makes them: the `-phone`, `-tall` and `-s` pictures, the AVIF first screen, and the `-phone` and `-mid` videos. Run it again after you change a render, or phones will keep the old picture.

## The slow walk and the three looks

`renders/photo/walk.py` draws the garden wall as see-through layers, and `walk_film.py` slides each one by its distance from the camera, which makes a real sideways camera move: `static/video/garden-walk.mp4`, 12 seconds, there and back, so it loops without a jump. `garden-walk-phone.mp4` is the same film cropped for phones, and `garden-walk-mid.mp4` is a smaller one for tablets.

`renders/photo/looks.py` draws one patio in three sets of colors for "One patio, three looks". The names and swatches are in `looks` in `content/pages.mjs`.

"What you get on paper" is an example. Its list matches the patio in the picture beside it, so change both together.

## First screen

The picture fills the whole first screen and the menu floats over it. It is made of three pictures of the same size in `static/img/hero/`: `back` (wall and shadows), `tree`, and `front` (the other plants and the furniture). The headline stands between `back` and `tree`, so the plants cover a little of it, and it is multiplied into the wall so the plaster shows through the letters. If you change the headline, check that the palm still leaves it readable. `renders/photo/opening.py` draws the pictures, `web_opening.py` saves them for the page, and `drift.py` makes `wall-breeze.mp4`, the moving shadows. Phones and tall screens get the `-tall` set and no video.

## Layers

Most sections have four levels: a soft arch or colour at the back, the picture, a raised white card, and a real object in front that crosses the edges. The front objects (hanging fern, lanterns, pots, close-up leaves) are in `static/img/front/`. `renders/photo/front.py` draws them and `web_front.py` trims them and adds the soft shadow. Every raised card uses the same shadow, `--lift` in `static/style.css`.

## Questions, how-to guides and pages for one kind of place

- `content/questions.mjs`: buyer questions, shown under `/questions`. The list of sources (`S`) is at the top.
- `content/more.mjs`: the newer how-to guides (`howto`) and the service pages for rentals, restaurants, rooftops, offices and homes for sale (`niches`).

Each entry has `quick` (the short answer) and `keys` (the takeaways), which appear at the top of the page. `related` links work in both directions. A new entry reaches the menu or lists, the sitemap, the search data and the AI text files by itself. Titles are questions people really ask, and a claim that is not our own price or way of working needs a source.

