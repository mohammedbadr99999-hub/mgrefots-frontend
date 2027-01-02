// Mary & May — 1 product, 1 Jan 2027, from the imported channel sheet (كل المنتجات - المستورد), sheet2.
// Price = sheet cost x 1.25: 155 -> 193.75 (Tranexamic Acid + Glutathione Eye Cream 12 g, cost dated 2026-07-18).
// 2 Jan (later): the Spicule Collagen PDRN Cream 1000 Shot 50 ml is published — the 50 ml pack is proven by two
//   listings that sell it (beautyhacks.net 700 EGP, nuakoreancosmetics.es "50ml") and the packshot comes from the
//   Spanish listing on white, cut to transparency. Cost 600 x 1.25 = 750. Category Moisturizers.
// Still held: the two Spicule PDRN creams. The sheet says 50 ml, the brand's own pages say 15 g; only the collagen cream has an
// Egyptian 50 ml listing (beautyhacks.net, 700 EGP), the retinol one has none. Not published at a guessed size.
// Held: the four set/bundle rows (Glutathione Eye Cream Special Set 670, Tranexamic set 30g+2 630, "المجموعه 660 بدل 700", "المجموعه ال3 قطع 700").
// Category: sheet عناية بالعين -> Eye care. Image: retailer pack shot of the 12 g tube (xoxo-eg), cut and composed.
const maryMay = [
  ['mary-may-eye-cream-12g',"Tranexamic Acid + Glutathione Eye Cream","12 g",198.75,'Eye care','mary-may-eye-cream-12g.webp'],
  ['mary-may-spicule-collagen-pdrn-1000-50ml',"Spicule Collagen PDRN Cream 1000 Shot","50 ml",750,'Moisturizers','mm-spicule-collagen-pdrn-1000-50ml.webp'],
  ['mary-may-glutathione-eye-cream-special-set',"Glutathione Eye Cream Special Set","30 g + 12 g x2",837.5,'Eye care','mary-may-glutathione-eye-cream-special-set.webp']
].map(([id,name,size,price,category,image])=>({id,name:'Mary & May '+name,brand:'Mary & May',brandGroup:'Imported',size,price,category,image:'/beauty/assets/mary-may/'+image}));

export { maryMay };
