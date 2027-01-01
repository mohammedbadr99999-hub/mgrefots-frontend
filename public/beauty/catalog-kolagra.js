// Kolagra (Biostream Pharmaceuticals) — 3 products, 1 Jan 2027, from the Egyptian channel sheet (كل المنتجات - المصري), sheet2.
// Price = sheet cost x 1.25: 37 -> 46.25 (bar), 102 -> 127.50 (cleanser), 72.50 -> 90.63 (men's roll-on). Costs dated 2026-09-02.
// Sizes: the sheet left the men's roll-on blank; the pack reads 60 ml. The bar is 100 gm and the cleanser 200 ml per pack + sheet.
// Held: Multivitamin Sheet Mask (46) — the single-sheet pack carries no size, so it cannot be listed with a size.
// Held: Sunscreen Dry Touch Gel Cream SPF 50+ (87.50) — the only pack shot available has a hard cast shadow that cannot be cut cleanly yet.
// Categories: bar + cleanser -> Cleansers; roll-on -> Deodorants.
const kolagra = [
  ['kolagra-acne-prone-skin-bar-b3-100g',"Acne Prone Skin Bar B3","100 g",46.25,'Cleansers','kolagra-acne-prone-skin-bar-b3-100g.webp'],
  ['kolagra-oily-skin-cleanser-b3-200ml',"Oily Skin Cleanser B3","200 ml",127.5,'Cleansers','kolagra-oily-skin-cleanser-b3-200ml.webp'],
  ['kolagra-super-dry-roll-on-silver-scent-60ml',"Super Dry 48H Men's Roll-On Deodorant Silver Scent","60 ml",90.63,'Deodorants','kolagra-super-dry-roll-on-silver-scent-60ml.webp']
].map(([id,name,size,price,category,image])=>({id,name:'Kolagra '+name,brand:'Kolagra',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/kolagra/'+image}));

export { kolagra };
