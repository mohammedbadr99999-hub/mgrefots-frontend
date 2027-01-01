// Mary & May — 1 product, 1 Jan 2027, from the imported channel sheet (كل المنتجات - المستورد), sheet2.
// Price = sheet cost x 1.25: 155 -> 193.75 (Tranexamic Acid + Glutathione Eye Cream 12 g, cost dated 2026-07-18).
// Held: the two Spicule PDRN creams. The sheet says 50 ml, the brand's own pages say 15 g; only the collagen cream has an
// Egyptian 50 ml listing (beautyhacks.net, 700 EGP), the retinol one has none. Not published at a guessed size.
// Held: the four set/bundle rows (Glutathione Eye Cream Special Set 670, Tranexamic set 30g+2 630, "المجموعه 660 بدل 700", "المجموعه ال3 قطع 700").
// Category: sheet عناية بالعين -> Eye care. Image: retailer pack shot of the 12 g tube (xoxo-eg), cut and composed.
const maryMay = [
  ['mary-may-eye-cream-12g',"Tranexamic Acid + Glutathione Eye Cream","12 g",193.75,'Eye care','mary-may-eye-cream-12g.webp']
].map(([id,name,size,price,category,image])=>({id,name:'Mary & May '+name,brand:'Mary & May',brandGroup:'Imported',size,price,category,image:'/beauty/assets/mary-may/'+image}));

export { maryMay };
