// ALICE — 7 products from his Egyptian channel sheet (razors). Price = sheet cost x 1.25, rounded to piastres:
// 124.5->155.63 (Aloe Vera / Mint / Rose Oil Exception 2 razors), 125->156.25 (Vitamin C Exception 2 razors),
// 93->116.25 (Triple Blade Silky Smooth, sensitive skin, 2 razors), 32.5->40.63 (Comfortglide Breeze facial, 3 razors),
// 110->137.5 (Pearlmax Roll Play Pro body razor, 6 blades).
// The sheet lists the Aloe Vera, Mint and Triple Blade packs twice (an older generic name and a newer one) at the same cost,
// so each is one card. The site has no shaving / hair-removal category, so all seven sit in Body care.
// Images: the brand's own store (kozamtik) pack shots for the four Exception packs and the facial box; a retailer pack+contents
// shot for the triple-blade sensitive box (its white side panel survives the cut); the jumia listing shot for Roll Play Pro.
const alice = [
  ['al-aloevera-exception-2',"Aloe Vera Exception Razor","2 razors",155.63,'Body care','al-aloevera-exception-2.webp'],
  ['al-mint-exception-2',"Mint Exception Razor","2 razors",155.63,'Body care','al-mint-exception-2.webp'],
  ['al-rose-oil-exception-2',"Rose Oil Exception Razor","2 razors",155.63,'Body care','al-rose-oil-exception-2.webp'],
  ['al-vitamin-c-exception-2',"Vitamin C Exception Razor","2 razors",156.25,'Body care','al-vitamin-c-exception-2.webp'],
  ['al-triple-blade-sensitive-2',"Triple Blade Silky Smooth Razor for Sensitive Skin","2 razors",116.25,'Body care','al-triple-blade-sensitive-2.webp'],
  ['al-comfortglide-breeze-facial-3',"Comfortglide Breeze Facial Razors","3 razors",40.63,'Body care','al-comfortglide-breeze-facial-3.webp'],
  ['al-roll-play-pro-body-6',"Pearlmax Roll Play Pro Body Razor","6 blades",137.5,'Body care','al-roll-play-pro-body-6.webp']
].map(([id,name,size,price,category,image])=>({id,name:'ALICE '+name,brand:'ALICE',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/alice/'+image}));

export { alice };
