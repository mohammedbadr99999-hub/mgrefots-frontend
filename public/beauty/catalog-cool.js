// Cool (Covix Care) — 2 products, 1 Jan 2027, from the imported channel sheet (كل المنتجات - المستورد), sheet2.
// Price = sheet cost x 1.25: 450->562.50 (Intimate Wash Everyday Care Moroccan Formula 215 ml, cost dated 2026-08-27),
// 390->487.50 (Intimate Wash Aker Fassi 215 ml, cost dated 2026-06-03).
// Held: the sheet's "Cool covix" rows (370, no size, two dates) and "Cofix Care Cool Daily Intimate Wash With Aker Fassi"
// (450, no size) cannot be tied to a pack, so they are not published.
// Categories: the sheet's غسول and أخرى both map to Cleansers (intimate wash).
// Images: retailer pack shots of the two 215 ml bottles (blue cap = Moroccan Formula, red cap = Aker Fassi), cut and composed.
const cool = [
  ['cool-intimate-wash-moroccan-215ml',"Cool Intimate Wash Everyday Care Moroccan Formula","215 ml",562.5,'Cleansers','cool-intimate-wash-moroccan-215ml.webp'],
  ['cool-intimate-wash-aker-fassi-215ml',"Cool Intimate Wash Everyday Care Aker Fassi","215 ml",487.5,'Cleansers','cool-intimate-wash-aker-fassi-215ml.webp']
].map(([id,name,size,price,category,image])=>({id,name:'Cool '+name,brand:'Cool',brandGroup:'Imported',size,price,category,image:'/beauty/assets/cool/'+image}));

export { cool };
