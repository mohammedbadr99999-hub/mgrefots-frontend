// DAKY (Medinza Pharm) — 5 products, 1 Jan 2027, from the Egyptian channel sheet (كل المنتجات - المصري), sheet2.
// Price = sheet cost x 1.25: 170 -> 212.50 (both serums), 107.50 -> 134.38 (Daky Cream 60 g and the Sensitive Zone cream), 125 -> 156.25 (Night cream).
// Sizes all present in the sheet and matching the packs (serums 30 ml, creams 50-60 g).
// Categories: سيروم وأمبول -> Serums; مرطب وكريم and حب الشباب والبقع -> Moisturizers (the site has no pigmentation key).
const daky = [
  ['daky-alpha-arbutin-serum-30ml',"Alpha-Arbutin 2% Skin Serum","30 ml",212.5,'Serums','daky-alpha-arbutin-serum-30ml.webp'],
  ['daky-retinol-serum-30ml',"Retinol Skin Serum","30 ml",212.5,'Serums','daky-retinol-serum-30ml.webp'],
  ['daky-cream-60g',"Daky Cream","60 g",134.38,'Moisturizers','daky-cream-60g.webp'],
  ['daky-night-whitening-cream-50g',"Night Whitening Cream","50 g",156.25,'Moisturizers','daky-night-whitening-cream-50g.webp'],
  ['daky-sensitive-whitening-cream-50g',"Whitening Cream For Sensitive Zone","50 g",134.38,'Moisturizers','daky-sensitive-whitening-cream-50g.webp']
].map(([id,name,size,price,category,image])=>({id,name:'DAKY '+name,brand:'DAKY',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/daky/'+image}));

export { daky };
