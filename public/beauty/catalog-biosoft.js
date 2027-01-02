// Bio Soft — 4 products, 1 Jan 2027, from the Egyptian channel sheet (كل المنتجات - المصري), sheet2.
// Prices = sheet cost x 1.25: 83 -> 103.75 each.
// Sizes: the sheet has none. Every variant is sold at 500 ml (jumia: "Bio Soft AVOCADO DEEP CONDITIONER 500 ML",
// coconut 500 مل, "DEEP CONDITIONER WITH SHEA 500ML", "Deep Conditioner with Hyaluronic Acid - 500ml"; also allampharmacy,
// noon, amazon), so 500 ml is proven for all four.
// Categories: عناية بالشعر -> Hair care.
const biosoft = [
  ['biosoft-avocado-deep-conditioner-500ml',"Avocado Natural Moisturising Deep Conditioner","500 ml",108.75,'Hair care','biosoft-avocado-deep-conditioner-500ml.webp'],
  ['biosoft-coconut-deep-conditioner-500ml',"Coconut Natural Moisturising Deep Conditioner","500 ml",108.75,'Hair care','biosoft-coconut-deep-conditioner-500ml.webp'],
  ['biosoft-shea-deep-conditioner-500ml',"Shea Natural Moisturising Deep Conditioner","500 ml",108.75,'Hair care','biosoft-shea-deep-conditioner-500ml.webp'],
  ['biosoft-hyaluronic-acid-hair-treatment-500ml',"Hyaluronic Acid Hair Treatment Deep Conditioner","500 ml",108.75,'Hair care','biosoft-hyaluronic-acid-hair-treatment-500ml.webp']
].map(([id,name,size,price,category,image])=>({id,name:'Bio Soft '+name,brand:'Bio Soft',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/biosoft/'+image}));

export { biosoft };
