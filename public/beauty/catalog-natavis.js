// Natavis — 7 products, 1 Jan 2027, from the Egyptian channel sheet (كل المنتجات - المصري), sheet2 (all rows dated 2026-11-12).
// Price = sheet cost x 1.25: 355->443.75 (Retinol Night Serum 30 ml), 355->443.75 (Ultra Hydrate Serum 30 ml),
// 355->443.75 (Vitamin B3 Niacinamide 10% Serum 30 ml), 170->212.50 (Vitamin C Cleanser 180 ml),
// 285->356.25 (Vitamin C Moisturizer 50 ml), 420->525 (Ultra Protect SPF 50+ 90 ml), 183->228.75 (White Advanced Cream 30 ml).
// Categories follow the site's keys: سيروم وأمبول -> Serums, غسول -> Cleansers, مرطب وكريم -> Moisturizers, واقي شمس -> Sun care.
// Images: the brand's own pack shots (natavis.com); the White Advanced front and the 50 ml Vitamin C Moisturizer come from
// retailer listings because the brand site only shows the back of that tube and sells the moisturizer under a 75 ml SKU.
const natavis = [
  ['natavis-retinol-night-serum-30ml',"Retinol Night Serum","30 ml",448.75,'Serums','natavis-retinol-30ml.webp'],
  ['natavis-ultra-hydrate-serum-30ml',"Ultra Hydrate Serum","30 ml",448.75,'Serums','natavis-ultra-hydrate-30ml.webp'],
  ['natavis-vitamin-b3-serum-30ml',"Vitamin B3 Niacinamide 10% Serum","30 ml",448.75,'Serums','natavis-b3-30ml.webp'],
  ['natavis-vitamin-c-cleanser-180ml',"Vitamin C Cleanser","180 ml",217.5,'Cleansers','natavis-vitc-cleanser-180ml.webp'],
  ['natavis-vitamin-c-moisturizer-50ml',"Vitamin C Moisturizer","50 ml",361.25,'Moisturizers','natavis-vitc-moisturizer-50ml.webp'],
  ['natavis-ultra-protect-spf50-90ml',"Ultra Protect SPF 50+","90 ml",530,'Sun care','natavis-ultra-protect-spf50-90ml.webp'],
  ['natavis-white-advanced-cream-30ml',"White Advanced Cream","30 ml",233.75,'Moisturizers','natavis-white-advanced-30ml.webp']
].map(([id,name,size,price,category,image])=>({id,name:'Natavis '+name,brand:'Natavis',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/natavis/'+image}));

export { natavis };
