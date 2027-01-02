// Super Kids (Parkville) — 12 products, official packshots from the brand's own store eparkville.com.
// Site price = cost x 1.25: 151 -> 188.75, 159.5 -> 199.38, 173 -> 216.25, 110.5 -> 138.13, 85 -> 106.25,
// 128 -> 160, 101 -> 126.25, 108 -> 135, 104 -> 130, 117.5 -> 146.88, 60 -> 75.
// 31 Dec: the Lollipop roll-on is added. The sheet says 40 ml; the pack itself prints 30 ml and every retailer
//   lists 30 ml, so the card shows the size printed on the pack (price 96.88 = 77.5 x 1.25 from the sheet).
// Held back, not guessed: the 95% Water Wipes 72 (not a cosmetic line, no matching category here),
// the Lollipop roll-on (sheet says 40 ml, the packshot says 30 ml) and the Sweet Scent roll-on 50 ml
// (the brand's store only has a pineapple 30 ml and a fragrance-free 30 ml, so that size has no packshot).
const superKids = [
  ['sk-2in1-500',"2-in-1 Shampoo & Conditioner Blueberry","500 ml",193.75,'Hair care','sk-2in1-500.webp'],
  ['sk-3in1-500',"3-in-1 Shampoo, Conditioner & Bath Gel Strawberry Milkshake","500 ml",204.38,'Hair care','sk-3in1-500.webp'],
  ['sk-body-lotion-300',"Body Lotion Intense Moisturization","300 ml",221.25,'Body care','sk-body-lotion-300.webp'],
  ['sk-curly-gel-250',"Curly Hair Gel Defining & Holding","250 ml",143.13,'Hair care','sk-curly-gel-250.webp'],
  ['sk-curly-spray-250',"Curly Refreshing Spray Booster & Energizer","250 ml",111.25,'Hair care','sk-curly-spray-250.webp'],
  ['sk-curly-shampoo-300',"Curly Shampoo Hydrating & Moisturizing","300 ml",165,'Hair care','sk-curly-shampoo-300.webp'],
  ['sk-hair-cream-200',"Hair Cream Easy Styling","200 ml",131.25,'Hair care','sk-hair-cream-200.webp'],
  ['sk-shampoo-green-apple-300',"Shampoo Green Apple","300 ml",140,'Hair care','sk-shampoo-green-apple-300.webp'],
  ['sk-shampoo-strawberry-300',"Shampoo Strawberry Milkshake","300 ml",135,'Hair care','sk-shampoo-strawberry-300.webp'],
  ['sk-leave-in-250',"Leave-In Conditioner Curls Activator","250 ml",151.88,'Hair care','sk-leave-in-250.webp'],
  ['sk-lip-balm-strawberry',"Lip Balm Strawberry","10 g",80,'Lip care','sk-lip-balm-strawberry-v2.webp'],
  ['sk-roll-on-lollipop-30',"Roll-On Deodorant Lollipop Scent","30 ml",101.88,'Deodorants','sk-roll-on-lollipop-30.webp']
].map(([id,name,size,price,category,image])=>({id,name:'Super Kids '+name,brand:'Super Kids',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/super-kids/'+image}));

export { superKids };
