// Derma Ten — 9 products from his Egyptian channel sheet (the Derma Powers serum line, all 30 ml).
// Price = sheet cost x 1.25 for every row: 170.5 -> 213.13.
// The sheet has 10 rows for 9 products: "Derma Powers Pore Refining Power Niacinamide 5% 30ml" and
// "Pore Refining Power Niacinamide 5% 30ml" are the same serum at the same cost, so one card.
// Every product here is a face serum, so all nine sit in Serums (his sheet files the glycolic one under peels).
// Images: the brand's own bottle shots (retail listings carry the same renders); the acne and arbutin bottles
// came from Egyptian pharmacy listings because the brand site has already moved those two SKUs to new formulas.
const dermaTen = [
  ['dt-acne-fighting',"Derma Powers Acne Fighting Serum Salicylic Acid 2%","30 ml",213.13,'Serums','dt-acne-fighting.webp'],
  ['dt-anti-aging-retinol',"Derma Powers Anti-Aging Serum Retinol 1%","30 ml",213.13,'Serums','dt-anti-aging-retinol.webp'],
  ['dt-firming',"Derma Powers Firming Serum","30 ml",213.13,'Serums','dt-firming.webp'],
  ['dt-glowing-vitc',"Derma Powers Glowing Serum Vitamin C 10%","30 ml",213.13,'Serums','dt-glowing-vitc.webp'],
  ['dt-reviving-glycolic',"Derma Powers Reviving Serum Glycolic Acid 10%","30 ml",213.13,'Serums','dt-reviving-glycolic.webp'],
  ['dt-pore-refining',"Derma Powers Pore Refining Serum Niacinamide 5%","30 ml",213.13,'Serums','dt-pore-refining.webp'],
  ['dt-soothing',"Derma Powers Soothing Serum","30 ml",213.13,'Serums','dt-soothing.webp'],
  ['dt-hydra-brightening',"Hydra Brightening Serum Alpha Arbutin 2%","30 ml",213.13,'Serums','dt-hydra-brightening.webp'],
  ['dt-hydra-hyaluronic',"Hydra Power Serum Hyaluronic Acid 2%","30 ml",213.13,'Serums','dt-hydra-hyaluronic.webp']
].map(([id,name,size,price,category,image])=>({id,name:'Derma Ten '+name,brand:'Derma Ten',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/derma-ten/'+image}));

export { dermaTen };
