// Divol — 8 products, 1 Jan 2027, from the Egyptian channel sheet (كل المنتجات - المصري), sheet2. Kids hair and bath line.
// Price = sheet cost x 1.25: 155->193.75 (Hair Bath & Mask Cream 450 g), 185->231.25 (Kids Hair Serum 80 ml),
// 126->157.5 (Kids Leave-in 250 g), 81->101.25 (each 300 ml kids shower gel), 111->138.75 (Kids Shampoo Shea Butter 450 ml),
// 120->150 (Kids Shampoo Oil Control 250 ml).
// Categories: the sheet files the whole line under أطفال, which the site has no key for; the honest keys are Hair care
// (mask, serum, leave-in, shampoos) and Body care (the shower gels).
// Sizes are read off the packs; the 450 ml shea shampoo card uses the 450 ml bottle shot (the first listing I found showed the
// 250 ml bottle, so it was swapped).
// Images: white-background pack shots from Egyptian pharmacies and jumia; the white tubs and the serum carton sit on pale
// backgrounds, so those three are cut with u2net instead of flood_white.
const divol = [
  ['divol-hair-bath-mask-cream-450g',"Hair Bath & Mask Cream","450 g",198.75,'Hair care','divol-hair-bath-mask-cream-450g.webp'],
  ['divol-kids-hair-serum-80ml',"Kids Hair Serum","80 ml",236.25,'Hair care','divol-kids-hair-serum-80ml.webp'],
  ['divol-kids-leave-in-conditioner-250g',"Kids Leave-in Hair Conditioner","250 g",162.5,'Hair care','divol-kids-leave-in-conditioner-250g.webp'],
  ['divol-kids-shower-gel-blueberry-300ml',"Kids Shower Gel Blueberry","300 ml",106.25,'Body care','divol-kids-shower-gel-blueberry-300ml.webp'],
  ['divol-kids-shower-gel-cotton-candy-300ml',"Kids Shower Gel Cotton Candy","300 ml",106.25,'Body care','divol-kids-shower-gel-cotton-candy-300ml.webp'],
  ['divol-kids-shower-gel-vanilla-300ml',"Kids Shower Gel Vanilla","300 ml",106.25,'Body care','divol-kids-shower-gel-vanilla-300ml.webp'],
  ['divol-kids-shampoo-shea-butter-450ml',"Kids Shampoo Shea Butter","450 ml",143.75,'Hair care','divol-kids-shampoo-shea-butter-450ml.webp'],
  ['divol-kids-shampoo-oil-control-250ml',"Kids Shampoo Oil Control","250 ml",155,'Hair care','divol-kids-shampoo-oil-control-250ml.webp']
].map(([id,name,size,price,category,image])=>({id,name:'Divol '+name,brand:'Divol',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/divol/'+image}));

export { divol };
