// Fino (Shiseido) — 6 products, all imported. Built 2026-12-19 from the Sho3la imported channel and the imported workbook (كل المنتجات - المستورد).
// Site price = supplier cost x 1.25 (650 -> 813, 800 -> 1000, 625 -> 781, 750 -> 938).
// Count check: the channel lists these six; the older "Shiseido Fino Premium Touch Hair Mask" row (650, 23 May) is the same mask without a size, so it folds into the 230 g row.
// The plain Hair Oil row carries no size in the workbook; the brand sells it as 70 ml, and the channel lists it beside the two named 70 ml serum oils at a different price, so it stays its own product.
// Images: /beauty/assets/fino/ — transparent 700x900 single-pack shots.
const fino = [
  ['fino-premium-touch-hair-mask-230g',"Premium Touch Hair Mask","230 g",813,'Hair care','fino-premium-touch-hair-mask-230g.png'],
  ['fino-premium-touch-shampoo-550ml',"Premium Touch Shampoo","550 ml",1000,'Hair care','fino-premium-touch-shampoo-550ml.png'],
  ['fino-premium-touch-conditioner-550ml',"Premium Touch Conditioner","550 ml",1000,'Hair care','fino-premium-touch-conditioner-550ml.png'],
  ['fino-premium-touch-hair-oil-70ml',"Premium Touch Hair Oil","70 ml",781,'Hair care','fino-premium-touch-hair-oil-70ml.png'],
  ['fino-premium-touch-hair-oil-serum-airy-smooth-70ml',"Premium Touch Hair Oil Serum Airy Smooth","70 ml",813,'Hair care','fino-premium-touch-hair-oil-serum-airy-smooth-70ml.png'],
  ['fino-premium-touch-hair-oil-serum-rich-moist-70ml',"Premium Touch Hair Oil Serum Rich Moist","70 ml",938,'Hair care','fino-premium-touch-hair-oil-serum-rich-moist-70ml.png'],
].map(([id,name,size,price,category,image])=>({id,name:'Fino '+name,brand:'Fino',brandGroup:'Imported',size,price,category,image:'/beauty/assets/fino/'+image}));

export { fino };
