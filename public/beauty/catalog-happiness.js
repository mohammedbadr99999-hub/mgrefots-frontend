// Happiness (Baby Dreams) — 4 products, 1 Jan 2027, from the Egyptian channel sheet (كل المنتجات - المصري), sheet2.
// Prices = sheet cost x 1.25: 180 -> 225.00 (hair cream), 156.50 -> 195.63 (shampoo), 134.50 -> 168.13 (hair oil),
// 69 -> 86.25 (diaper cream).
// Sizes: hair cream 300 g and shampoo 400 ml match the sheet; the sheet left the hair oil and the diaper cream blank and the
// packs read 120 ml and 125 g (also abdin/allampharmacy/jumia listings), so both are proven.
// Categories: the sheet says أطفال (kids) and the site has no kids key, so the hair line goes to Hair care and the diaper
// cream to Moisturizers.
const happiness = [
  ['happiness-baby-dreams-hair-cream-300g',"Baby Dreams Hair Cream","300 g",225,'Hair care','happiness-baby-dreams-hair-cream-300g.webp'],
  ['happiness-baby-dreams-shampoo-2in1-400ml',"Baby Dreams Shampoo 2 in 1","400 ml",195.63,'Hair care','happiness-baby-dreams-shampoo-2in1-400ml.webp'],
  ['happiness-baby-dreams-hair-oil-120ml',"Baby Dreams Hair Oil Anti-Frizz","120 ml",168.13,'Hair care','happiness-baby-dreams-hair-oil-120ml.webp'],
  ['happiness-baby-dreams-soothing-diaper-cream-125g',"Baby Dreams Soothing Cream for Diapers Area","125 g",86.25,'Moisturizers','happiness-baby-dreams-soothing-diaper-cream-125g.webp']
].map(([id,name,size,price,category,image])=>({id,name:'Happiness '+name,brand:'Happiness',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/happiness/'+image}));

export { happiness };
