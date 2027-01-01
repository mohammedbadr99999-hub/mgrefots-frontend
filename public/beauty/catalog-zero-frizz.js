// Zero Frizz — 4 products, 1 Jan 2027, from the Egyptian channel sheet (كل المنتجات - المصري), sheet2. All 355 ml, cost 140.
// Price = sheet cost x 1.25 -> 175.00 each.
// Sheet handling: "Triple Butter Conditioner – 355ml" (2026-10-31) and "Triple Butter Hair Conditioner 355 ml (Shea, Mango and Cupuacu)"
// (2026-11-26) are the same bottle, so one card. The sheet's "Keratin Corrective Conditioner" is the pack labelled
// "Zero Frizz Keratin Conditioner" (355 ml), published under the pack's own name.
// Held: "Curl Defining Conditioner with Shea Butter 355ml" (152) — the only curl conditioner pack shot is the Shea OIL bottle,
// which is its own row here, so this one waits for its own image.
// Category: عناية بالشعر -> Hair care for all four.
const zeroFrizz = [
  ['zero-frizz-keratin-shampoo-355ml',"Keratin Shampoo","355 ml",175,'Hair care','zero-frizz-keratin-shampoo-355ml.webp'],
  ['zero-frizz-keratin-conditioner-355ml',"Keratin Conditioner","355 ml",175,'Hair care','zero-frizz-keratin-corrective-conditioner-355ml.webp'],
  ['zero-frizz-triple-butter-conditioner-355ml',"Triple Butter Conditioner","355 ml",175,'Hair care','zero-frizz-triple-butter-conditioner-355ml.webp'],
  ['zero-frizz-curly-shea-oil-conditioner-355ml',"Curly Defining Shea Oil Conditioner","355 ml",175,'Hair care','zero-frizz-curly-defining-shea-oil-conditioner-355ml.webp']
].map(([id,name,size,price,category,image])=>({id,name:'Zero Frizz '+name,brand:'Zero Frizz',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/zero-frizz/'+image}));

export { zeroFrizz };
