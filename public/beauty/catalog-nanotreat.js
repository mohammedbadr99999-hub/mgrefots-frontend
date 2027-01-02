// Nano Treat — 5 products, 1 Jan 2027, from the Egyptian channel sheet (كل المنتجات - المصري), sheet2.
// Prices = sheet cost x 1.25: 180 -> 225.00 for each serum, 78 -> 97.50 for the cleanser (costs dated 2026-10-18 / 2026-10-15).
// Sizes: the sheet has no size for the four serums. Every pack shot carries 1.01 FL.OZ / 30 ML, and the retailer
// listings (jumia, aminpharmacy, oxygen) all say 30 ml, so 30 ml is proven. The cleanser pack reads 200 ml / 3.38 FL.OZ.
// Categories: سيروم وأمبول -> Serums, غسول -> Cleansers.
const nanotreat = [
  ['nanotreat-hyaluronic-acid-serum-advanced-30ml',"Hyaluronic Acid Serum Advanced","30 ml",230,'Serums','nanotreat-hyaluronic-acid-serum-advanced-30ml.webp'],
  ['nanotreat-niacinamide-serum-advanced-30ml',"Niacinamide Serum Advanced","30 ml",230,'Serums','nanotreat-niacinamide-serum-advanced-30ml.webp'],
  ['nanotreat-retinol-vit-e-serum-advanced-30ml',"Retinol & Vit E Serum Advanced","30 ml",230,'Serums','nanotreat-retinol-vit-e-serum-advanced-30ml.webp'],
  ['nanotreat-vitamin-c-serum-advanced-30ml',"Vitamin C Serum Advanced","30 ml",230,'Serums','nanotreat-vitamin-c-serum-advanced-30ml.webp'],
  ['nanotreat-oily-skin-cleanser-advanced-200ml',"Oily Skin Cleanser Advanced","200 ml",102.5,'Cleansers','nanotreat-oily-skin-cleanser-advanced-200ml.webp']
].map(([id,name,size,price,category,image])=>({id,name:'Nano Treat '+name,brand:'Nano Treat',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/nanotreat/'+image}));

export { nanotreat };
