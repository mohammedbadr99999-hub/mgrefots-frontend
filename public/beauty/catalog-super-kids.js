// Super Kids (Parkville) — 13 products, official packshots from the brand's own store eparkville.com.
// Site price = cost x 1.25: 151 -> 188.75, 159.5 -> 199.38, 173 -> 216.25, 110.5 -> 138.13, 85 -> 106.25,
// 128 -> 160, 101 -> 126.25, 108 -> 135, 104 -> 130, 117.5 -> 146.88, 60 -> 75.
// 31 Dec: the Lollipop roll-on is added. The sheet says 40 ml; the pack itself prints 30 ml and every retailer
//   lists 30 ml, so the card shows the size printed on the pack (price 96.88 = 77.5 x 1.25 from the sheet).
// 2 Jan: the 95% Water Wipes 72 is added at 87.5 = 70 x 1.25 (the user asked for it explicitly) and
//   filed under Body care, because the site has no wipes category. Packshot cut out to a transparent
//   background from the brand's own store image.
// 2 Jan (later): the Hair Cream card showed a white rectangle behind the jar and the jar itself was
//   cropped at the lid. Re-cut from the brand store's own 2048 px shot (white field + pale blue disc
//   removed to real transparency, whole jar inside the frame) -> sk-hair-cream-200-v3.webp.
// 2 Jan (later, owner report): the Strawberry Milkshake 300 ml card showed a stray fragment and a
//   cropped base. Re-cut from the same clean 928x1047 packshot with 4% padding to a fresh file name
//   (sk-shampoo-strawberry-300-v4.webp) so no browser serves the old bytes; whole bottle inside the frame.
// Still held, not guessed: the Sweet Scent roll-on 50 ml. The brand's store lists only a lollipop 30 ml,
//   a pineapple 30 ml and a fragrance-free 30 ml, and the one 50 ml photo found is a phone snap taken on
//   a pharmacy shelf, which is not a clean packshot.
const superKids = [
  ['sk-2in1-500',"2-in-1 Shampoo & Conditioner Blueberry","500 ml",193.75,'Hair care','sk-2in1-500.webp'],
  ['sk-3in1-500',"3-in-1 Shampoo, Conditioner & Bath Gel Strawberry Milkshake","500 ml",204.38,'Hair care','sk-3in1-500.webp'],
  ['sk-body-lotion-300',"Body Lotion Intense Moisturization","300 ml",221.25,'Body care','sk-body-lotion-300-v2.webp'],
  ['sk-curly-gel-250',"Curly Hair Gel Defining & Holding","250 ml",143.13,'Hair care','sk-curly-gel-250-v2.webp'],
  ['sk-curly-spray-250',"Curly Refreshing Spray Booster & Energizer","250 ml",111.25,'Hair care','sk-curly-spray-250-v2.webp'],
  ['sk-curly-shampoo-300',"Curly Shampoo Hydrating & Moisturizing","300 ml",165,'Hair care','sk-curly-shampoo-300-v2.webp'],
  ['sk-hair-cream-200',"Hair Cream Easy Styling","200 ml",131.25,'Hair care','sk-hair-cream-200-v3.webp'],
  ['sk-shampoo-green-apple-300',"Shampoo Green Apple","300 ml",140,'Hair care','sk-shampoo-green-apple-300.webp'],
  ['sk-shampoo-strawberry-300',"Shampoo Strawberry Milkshake","300 ml",135,'Hair care','sk-shampoo-strawberry-300-v4.webp'],
  ['sk-leave-in-250',"Leave-In Conditioner Curls Activator","250 ml",151.88,'Hair care','sk-leave-in-250-v2.webp'],
  ['sk-lip-balm-strawberry',"Lip Balm Strawberry","10 g",80,'Lip care','sk-lip-balm-strawberry-v2.webp'],
  ['sk-water-wipes-72',"95% Water Wipes","72 wipes",87.5,'Body care','sk-water-wipes-72.webp'],
  ['sk-roll-on-lollipop-30',"Roll-On Deodorant Lollipop Scent","30 ml",101.88,'Deodorants','sk-roll-on-lollipop-30-v2.webp']
].map(([id,name,size,price,category,image])=>({id,name:'Super Kids '+name,brand:'Super Kids',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/super-kids/'+image}));

export { superKids };
