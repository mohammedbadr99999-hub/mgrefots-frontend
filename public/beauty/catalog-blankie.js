// Blankie — 9 products. Official packshots, cut on transparency.
// Site price = cost x 1.25: 68 -> 85, 48 -> 60, 37 -> 46.25, 68 -> 85, 76 -> 95.
// 31 Dec: the 150 ml Daily Moisturizer is added (75 = 60 x 1.25 from the 7 Nov sheet row) from a clean studio
//   shot found at nanoverastore.com; the earlier pass only had the brand's small gradient photo.
// 31 Dec: the Cotton Candy roll-on 30 ml is added (76.25 = 61 x 1.25) from a clean retail studio shot with a
//   baked soft shadow so the white pack reads on the pale card.
// 31 Dec: the Roll-On Sunscreen is added at the sheet's 50 ml (75 = 60 x 1.25). A 30 ml pack exists too and the
//   brand store lists that one, but noon sells a 50 ml pack of the same product, which matches the sheet.
// 31 Dec: the Diaper Rash Cream is added at 75 ml. His sheet has no size for it, but every Egyptian retailer that
//   carries it (jumia, noon, misr, lotus, onepharmacy, almasry, stuhm, advice) lists 75 ml and it is the only size
//   made. Price 56.88 = 45.5 x 1.25 from the sheet. Category from the sheet: مرطب وكريم.
// Held back, not guessed: the Diaper Rash Cream (no size anywhere on the sheet or the pack front; one retailer
// says 75 ml, not enough to commit), the Cotton Candy Roll-On Deodorant 30 ml (only photo is the brand's
// small gradient-background shot, too low resolution), and the 150 ml Daily Moisturizer (the only photo of
// that size is the brand's small gradient shot; the 40 ml is the clean one).
const blankie = [
  ['bl-3in1-200',"3-in-1 Shampoo, Conditioner & Body Wash","200 ml",90,'Hair care','bl-3in1-200.webp'],
  ['bl-baby-oil-100',"Baby Oil Body & Hair","100 ml",65,'Body care','bl-baby-oil-100.webp'],
  ['bl-daily-moisturizer-40',"Daily Moisturizer Face & Body","40 ml",51.25,'Body care','bl-daily-moisturizer-40.webp'],
  ['bl-daily-moisturizer-150',"Daily Moisturizer Face & Body","150 ml",80,'Body care','bl-daily-moisturizer-150.webp'],
  ['bl-roll-on-cotton-candy-30',"Roll-On Deodorant Cotton Candy 6+","30 ml",81.25,'Deodorants','bl-roll-on-cotton-candy-30.webp'],
  ['bl-sunscreen-roll-on-50',"Kids Roll-On Sunscreen SPF 50+","50 ml",80,'Sun care','bl-sunscreen-roll-on-50.webp'],
  ['bl-diaper-rash-cream-75',"Diaper Rash Cream","75 ml",61.88,'Moisturizers','bl-diaper-rash-cream-75.webp'],
  ['bl-hair-cream-120',"Kids Hair Cream Anti-Frizz","120 ml",90,'Hair care','bl-hair-cream-120.webp'],
  ['bl-sunscreen-120',"Kids Moisturizing Sunscreen SPF 50+","120 ml",100,'Sun care','bl-sunscreen-120.webp']
].map(([id,name,size,price,category,image])=>({id,name:'Blankie '+name,brand:'Blankie',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/blankie/'+image}));

export { blankie };
