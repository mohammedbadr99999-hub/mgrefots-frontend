// Malinda (Bluebell Pharmaceuticals) — 2 products, 1 Jan 2027, from the Egyptian channel sheet (كل المنتجات - المصري), sheet2.
// Price = sheet cost x 1.25: 201 -> 251.25 (gel), 200 -> 250.00 (cream). Both costs dated 2026-10-06.
// Sizes: the sheet has none. The brand's own store sells them as "Malinda Gel 250 ml" and "Malinda Skin Cream 120 g".
// Held: Gel Cleanser For Sensitive Skin (224) — no size on the pack or in any listing found, so it cannot be listed honestly.
// Held: the two "Mega Offer" routine rows (295 and 315) — bundles, not single products.
// Categories: مقشرات -> Cleansers for the AHA/BHA gel; مرطب وكريم -> Moisturizers for the cream.
const malinda = [
  ['malinda-gel-face-cleanser-aha-bha-250ml',"Gel Face Cleanser AHA/BHA","250 ml",251.25,'Cleansers','malinda-gel-face-cleanser-aha-bha-250ml.webp'],
  ['malinda-ultra-light-cream-120g',"Ultra-Light Revitalizing Moisturizer Cream","120 g",250,'Moisturizers','malinda-ultra-light-cream-120g.webp']
].map(([id,name,size,price,category,image])=>({id,name:'Malinda '+name,brand:'Malinda',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/malinda/'+image}));

export { malinda };
