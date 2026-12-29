# Patio Fronda

The home page of a garden decorating studio in Miami. Plain HTML, no framework.

## Put it online

Vercel builds the site from this repository: every push to `main` updates it. Its settings are in `vercel.json`. For any other host, run `node build.mjs` and upload everything inside `dist/`.

## Change something

Edit the files in `content/`, `static/` or `site.config.json`, then push. To look at it first, run `node build.mjs preview` and open `preview/index.html`. There is nothing to install, only Node 18 or newer.

| Setting in `site.config.json` | What it does |
| --- | --- |
| `siteUrl` | The address used in the canonical link and the sitemap. Leave it empty on Vercel: the build uses the project's live domain. When you add your own domain in Vercel, redeploy once and every link follows. |
| `formEndpoint` | Where the contact form sends. Until you fill it in, the form tells visitors that nothing was sent. |
| `email`, `phone` | Shown in the footer once filled in. Adding a phone also upgrades the business data for search engines. |
| `socialLinks` | A list of profile links, such as a YouTube channel. |
| `updated` | Change the date when you change the content. |

After it is live, add the site to Google Search Console and submit `/sitemap.xml`.

## Folders

- `content/` the words and plant data
- `static/` styles, scripts, fonts, images and videos
- `dist/` and `preview/` are made by the build and are not kept in the repository
- `renders/photo/` the Blender code for the garden scenes and videos. It needs `pip install bpy opencolorio pillow numpy opencv-python-headless`, plus the free Poly Haven models it names, in a folder set as `ASSETS`. `scenes.py` draws the pictures, `layers.py` draws the video layers, `assemble.sh` puts the videos together
- `images.py` turns renders and photos into web images
- `share-images.js` makes the logo and share image

## Pictures

The garden scenes and videos are original 3D renders, built with CC0 models, materials and skies from [Poly Haven](https://polyhaven.com). Credit is not required, and the page does not show any. The plant photos are public domain (CC0) from iNaturalist. Fonts are under the SIL Open Font License.

## Sample reviews

The five reviews use made-up names and say so on the page. They show while `sampleReviews` is `true` in `site.config.json`. Before real customers can see the site, put real clients' words in `content/pages.mjs` or set it to `false`: showing invented reviews as real ones breaks the [US rule on reviews](https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers).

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
