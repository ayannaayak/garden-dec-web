// Reviews from clients, in their own words, so do not reword them. Only use them with the client's permission. The first one is the big green card
export const reviews = [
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

// One review on its own, for the service and area pages
export const voice = name => { if (!name) return ''; const r = reviews.find(x => x[1] === name); if (!r) throw new Error('no review by ' + name); return `<figure class="voice"><blockquote>${r[0]}</blockquote><figcaption><b>${r[1]}</b>${r[2]}</figcaption></figure>`; };
