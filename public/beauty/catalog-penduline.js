// Penduline — 17 products, built 2026-12-19 from the Sho3la Egyptian workbook (كل المنتجات - المصري), rows 641-657,
// with sizes read from the brand's own store (penduline.com), which lists each pack size in the product name.
// Site price = supplier cost x 1.25.
// Images: /beauty/assets/penduline/ — transparent 700x900 pack shots.
const penduline = [
  ['penduline-anti-dandruff-hair-cream-150ml',"Anti-Dandruff Hair Cream for Dandruff Control","150 ml",167.5,'Hair care','penduline-anti-dandruff-hair-cream-150ml.png'],
  ['penduline-baby-body-lotion-blue-chamomile-200ml',"Baby Body Lotion Blue Chamomile","200 ml",187.5,'Body care','penduline-baby-body-lotion-blue-chamomile-200ml.png'],
  ['penduline-baby-cologne-baby-powder-100ml',"Baby Cologne Baby Powder","100 ml",106.88,'Body care','penduline-baby-cologne-baby-powder-100ml.png'],
  ['penduline-curly-hair-gel-for-kids-250ml',"Curly Hair Gel for Kids","250 ml",136.25,'Hair care','penduline-curly-hair-gel-for-kids-250ml.png'],
  ['penduline-kids-hair-mask-with-shea-butter-300ml',"Kids Hair Mask with Shea Butter","300 ml",211.25,'Hair care','penduline-kids-hair-mask-with-shea-butter-300ml.png'],
  ['penduline-kids-hair-oil-pink-120ml',"Kids Hair Oil Pink","120 ml",227.5,'Hair care','penduline-kids-hair-oil-pink-120ml.png'],
  ['penduline-kids-shampoo-blue-250ml',"Kids Shampoo Blue","250 ml",259.38,'Hair care','penduline-kids-shampoo-blue-250ml.png'],
  ['penduline-moringa-kids-conditioner-300ml',"Moringa Kids Conditioner","300 ml",193.13,'Hair care','penduline-moringa-kids-conditioner-300ml.png'],
  ['penduline-curly-kids-conditioner-300ml',"Curly Kids Conditioner","300 ml",197.5,'Hair care','penduline-curly-kids-conditioner-300ml.png'],
  ['penduline-kids-hair-cream-shea-butter-150ml',"Kids Hair Cream with Shea Butter","150 ml",196.88,'Hair care','penduline-kids-hair-cream-shea-butter-150ml.png'],
  ['penduline-kids-moisturizing-cream',"Kids Moisturizing Cream","50 ml",116.88,'Body care','penduline-kids-moisturizing-cream.png'],
  ['penduline-curly-argan-cream-for-kids',"Curly Argan Cream for Kids","",163.75,'Hair care','penduline-curly-argan-cream-for-kids.png'],
  ['penduline-kids-hair-cream-normal-dry',"Kids Hair Cream for Normal & Dry Hair","",155,'Hair care','penduline-kids-hair-cream-normal-dry.png'],
  ['penduline-moringa-oil-kids-hair-cream-250ml',"Moringa Oil Kids Hair Cream for Oily & Silky Hair","250 ml",167.5,'Hair care','penduline-moringa-oil-kids-hair-cream-250ml.png'],
  ['penduline-kids-shampoo-blue-small',"Kids Shampoo Blue (Small Size)","",191.25,'Hair care','penduline-kids-shampoo-blue-small.png'],
  ['penduline-kids-hair-serum-moringa-argan',"Kids Hair Serum Moringa & Argan","",313.75,'Hair care','penduline-kids-hair-serum-moringa-argan.png'],
  ['penduline-kids-perfume-alcohol-free-set',"Kids Perfume Alcohol Free (Set)","",133.75,'Perfumes','penduline-kids-perfume-alcohol-free-set.png'],
].map(([id,name,size,price,category,image])=>({id,name:'Penduline '+name,brand:'Penduline',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/penduline/'+image}));

export { penduline };
