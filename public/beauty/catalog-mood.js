// Mood — 19 single products, from the owner's Egyptian sheet (all prices are the channel cost).
// Site price = cost x 1.25: lotions 83.05 -> 103.81, shower gels 73 -> 91.25, body splashes 148 -> 185.
// brandGroup is Egyptian: the products come from the Egypt channel.
// The sheet's 3 four-piece gift sets (433.5) are listed as the supplier packages them: 433.5 x 1.25 = 541.88.
// Categories use the site's own keys (Body care / Cleansers / Sets) so the Arabic label resolves on product pages.
// Images: official packshots from the brand's own store e-mood.shop, cut on transparency at 1000x1200, product ~84% of the height.
const mood = [
  ['mood-body-lotion-bali',"Bali Moisturizing Body Lotion","150 g",108.81,'Body care','mood-body-lotion-bali.webp'],
  ['mood-body-lotion-vienna',"Vienna Moisturizing Body Lotion","150 g",108.81,'Body care','mood-body-lotion-vienna.webp'],
  ['mood-body-lotion-hawaii',"Hawaii Moisturizing Body Lotion","150 g",108.81,'Body care','mood-body-lotion-hawaii.webp'],
  ['mood-body-lotion-khaliji',"Khaliji Moisturizing Body Lotion","150 g",108.81,'Body care','mood-body-lotion-khaliji.webp'],
  ['mood-shower-gel-night',"Night Premium Shower Gel","750 g",96.25,'Cleansers','mood-shower-gel-night.webp'],
  ['mood-shower-gel-warm-vanilla',"Warm Vanilla Premium Shower Gel","750 g",96.25,'Cleansers','mood-shower-gel-warm-vanilla.webp'],
  ['mood-shower-gel-cherry-burst',"Cherry Burst Premium Shower Gel","750 g",96.25,'Cleansers','mood-shower-gel-cherry-burst.webp'],
  ['mood-shower-gel-creamy-coconut',"Creamy Coconut Premium Shower Gel","750 g",96.25,'Cleansers','mood-shower-gel-creamy-coconut.webp'],
  ['mood-shower-gel-dark',"Dark Premium Shower Gel","750 g",96.25,'Cleansers','mood-shower-gel-dark.webp'],
  ['mood-shower-gel-flower-bliss',"Flower Bliss Premium Shower Gel","750 g",96.25,'Cleansers','mood-shower-gel-flower-bliss.webp'],
  ['mood-shower-gel-sugar-rush',"Sugar Rush Premium Shower Gel","750 g",96.25,'Cleansers','mood-shower-gel-sugar-rush.webp'],
  ['mood-shower-gel-cairo',"Cairo Perfumed Shower Gel","750 g",96.25,'Cleansers','mood-shower-gel-cairo.webp'],
  ['mood-shower-gel-vienna',"Vienna Perfumed Shower Gel","750 g",96.25,'Cleansers','mood-shower-gel-vienna.webp'],
  ['mood-shower-gel-latino',"Latino Perfumed Shower Gel","750 g",96.25,'Cleansers','mood-shower-gel-latino.webp'],
  ['mood-shower-gel-santorini',"Santorini Perfumed Shower Gel","750 g",96.25,'Cleansers','mood-shower-gel-santorini.webp'],
  ['mood-body-splash-cherry-burst',"Cherry Burst Premium Body Splash Special Edition","220 ml",190,'Body care','mood-body-splash-cherry-burst.webp'],
  ['mood-body-splash-intense',"Intense Premium Body Splash Men's Collection","220 ml",190,'Body care','mood-body-splash-intense.webp'],
  ['mood-body-splash-sugar-rush',"Sugar Rush Premium Body Splash Special Edition","220 ml",190,'Body care','mood-body-splash-sugar-rush.webp'],
  ['mood-body-splash-warm-vanilla',"Warm Vanilla Premium Body Splash Special Edition","220 ml",190,'Body care','mood-body-splash-warm-vanilla.webp'],
  ['mood-gift-set-hawaii',"Hawaii Gift Set – 4 Pieces","4 pieces",546.88,'Sets','mood-all-over-hawaii-set.webp'],
  ['mood-gift-set-sugar-rush',"Sugar Rush Gift Set – 4 Pieces","4 pieces",546.88,'Sets','mood-all-over-sugar-rush-set.webp'],
  ['mood-gift-set-warm-vanilla',"Warm Vanilla Gift Set – 4 Pieces","4 pieces",546.88,'Sets','mood-all-over-warm-vanilla-set.webp']
].map(([id,name,size,price,category,image])=>({id,name:'Mood '+name,brand:'Mood',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/mood/'+image}));

export { mood };
