// Infinity (Infinity Spanish Labs) — 3 products, 1 Jan 2027, from the Egyptian channel sheet (كل المنتجات - المصري), sheet2.
// Price = sheet cost x 1.25.
// Sizes: Oil Control Sunscreen Gel Cream has no size in the sheet; the brand's own page and Egyptian listings (balbaapharmacies,
// omran, jumia, stuhm) all show 50 ml, so it is published at 50 ml. Whitening Sunscreen Lotion 50 ml and Panthenol Cream 50 g match the sheet.
// Held: two deodorant offer rows (Brightening & Illuminating Roll-On 80 ml offer, Vitamin C Extra Whitening Roll-On 1+1 80+60 ml) — bundles, not single products;
// and Omega 3 Gummies — a supplement, and the site has no supplement category.
const infinity = [
  ['infinity-oil-control-sunscreen-50ml',"Oil Control Sunscreen Gel Cream SPF 50+","50 ml",244.38,'Sun care','infinity-oil-control-sunscreen-50ml.webp'],
  ['infinity-whitening-sunscreen-lotion-50ml',"Whitening Sun Screen Lotion SPF 50+","50 ml",194.38,'Sun care','infinity-whitening-sunscreen-lotion-50ml.webp'],
  ['infinity-panthenol-cream-50g',"Panthenol Cream 5%","50 g",33.13,'Moisturizers','infinity-panthenol-cream-50g.webp']
].map(([id,name,size,price,category,image])=>({id,name:'Infinity '+name,brand:'Infinity',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/infinity/'+image}));

export { infinity };
