// VT Cosmetics — 2 products, built 2026-12-19 from the Sho3la imported channel and the imported workbook (كل المنتجات - المستورد).
// Site price = supplier cost x 1.25 (820 -> 1025, 900 -> 1125).
// Count check: the workbook has one row (Cica Collagen Mask); the supplier channel lists that row plus Reedle Shot 100; the Egyptian channel has no VT posts.
// Images: /beauty/assets/vt-cosmetics/ — Cica Collagen box is a transparent 700x900 single-box cut; Reedle Shot 100 is the whole bottle on white, because a white bottle on a white backdrop cannot be cut cleanly.
const vtCosmetics = [
  ['vt-cica-collagen-mask-30-sheets-320g',"Cica Collagen Mask 30 Sheets","320 g",1025,'Masks','vt-cica-collagen-mask-30-sheets-320g.png'],
  ['vt-reedle-shot-100-50ml',"Reedle Shot 100","50 ml",1125,'Serums','vt-reedle-shot-100-50ml.png'],
].map(([id,name,size,price,category,image])=>({id,name:'VT Cosmetics '+name,brand:'VT Cosmetics',brandGroup:'Imported',size,price,category,image:'/beauty/assets/vt-cosmetics/'+image}));

export { vtCosmetics };
