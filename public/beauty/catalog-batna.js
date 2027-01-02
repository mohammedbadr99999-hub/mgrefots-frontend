// BATNA — 5 products, 1 Jan 2027, from the Egyptian channel sheet (كل المنتجات - المصري), sheet2. All costs dated 2026-10-26.
// Price = sheet cost x 1.25.
// Sizes: the sheet left three of these blank; each is proven by the pack label on the retailer shot:
//   Scalp Fix 150 ml (pack label "150ML", ramytawfik listing), Glowify Facial Wash 150 ml (pack), Fortify Shampoo 250 ml (pack label 250ML;
//   the mtalaat listing title says 200 ml, the pack wins). Serum 30 ml and Spray 100 ml match the sheet.
// Categories: سيروم -> Serums, غسول -> Cleansers, عناية بالشعر/فروة الرأس -> Hair care, أخرى -> Toners (the Purify Spray is a skincare spray).
// Held: Glowify Deodorant Roll-On 60 ml (280 -> 350) — no clean pack shot found yet, so it is not published rather than shown with a wrong image.
const batna = [
  ['batna-bakuchiol-purify-serum-30ml',"Bakuchiol Purify Serum","30 ml",423.75,'Serums','batna-bakuchiol-purify-serum-30ml.webp'],
  ['batna-bakuchiol-purify-spray-100ml',"Bakuchiol Purify Spray","100 ml",355,'Toners','batna-bakuchiol-purify-spray-100ml.webp'],
  ['batna-fortify-shampoo-250ml',"Fortify Shampoo","250 ml",398.75,'Hair care','batna-fortify-shampoo-250ml.webp'],
  ['batna-glowify-facial-wash-150ml',"Glowify Facial Wash","150 ml",523.75,'Cleansers','batna-glowify-facial-wash-150ml.webp'],
  ['batna-scalp-fix-shampoo-150ml',"Scalp Fix Anti-Dandruff Shampoo","150 ml",336.25,'Hair care','batna-scalp-fix-shampoo-150ml.webp']
].map(([id,name,size,price,category,image])=>({id,name:'BATNA '+name,brand:'BATNA',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/batna/'+image}));

export { batna };
