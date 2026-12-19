// Olaplex — 3 products live, all imported. Built 2026-12-19 from the Sho3la imported channel and the imported workbook (كل المنتجات - المستورد).
// Site price = supplier cost x 1.25 (850 -> 1063, 730 -> 913, 740 -> 925).
// Count check: the channel lists five items; No.1 Bond Multiplier and No.2 Bond Perfector are held back until a 100 ml pack shot can be sourced (Olaplex only publishes the 525 ml bottle for both), so they are not published yet.
// No.3 is 850: the newer channel post and the 3 Nov workbook row beat the older 720 post.
// Images: /beauty/assets/olaplex/ — transparent 700x900 single-pack shots.
const olaplex = [
  ['olaplex-no-3-hair-perfector-100ml',"No.3 Hair Perfector","100 ml",1063,'Hair care','olaplex-no-3-hair-perfector-100ml.png'],
  ['olaplex-no-4-bond-maintenance-shampoo-100ml',"No.4 Bond Maintenance Shampoo","100 ml",913,'Hair care','olaplex-no-4-bond-maintenance-shampoo-100ml.png'],
  ['olaplex-no-5-bond-maintenance-conditioner-100ml',"No.5 Bond Maintenance Conditioner","100 ml",925,'Hair care','olaplex-no-5-bond-maintenance-conditioner-100ml.png'],
].map(([id,name,size,price,category,image])=>({id,name:'Olaplex '+name,brand:'Olaplex',brandGroup:'Imported',size,price,category,image:'/beauty/assets/olaplex/'+image}));

export { olaplex };
