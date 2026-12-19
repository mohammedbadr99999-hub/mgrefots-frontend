// Skinova Image — 14 products, built 2026-12-19 from the Sho3la Egyptian workbook (كل المنتجات - المصري), rows 752-774.
// Sizes: from the workbook where it gives one, otherwise from the brand owner's store (pharmaimage.com.eg, Pharma Image).
// Site price = supplier cost x 1.25.
// Images: /beauty/assets/skinova/ — transparent 700x900 pack shots.
const skinova = [
  ['skinova-aha-bha-10-clarifying-toner-250ml',"AHA/BHA 10% Clarifying Toner","250 ml",230,'Toners','skinova-aha-bha-10-clarifying-toner-250ml.png'],
  ['skinova-body-lotion-cotton-candy-200ml',"Body Lotion Cotton Candy","200 ml",192.5,'Body care','skinova-body-lotion-cotton-candy-200ml.png'],
  ['skinova-curly-hair-shampoo-250ml',"Curly Hair Shampoo","250 ml",226.25,'Hair care','skinova-curly-hair-shampoo-250ml.png'],
  ['skinova-foot-cream-75ml',"Foot Cream","75 ml",113.75,'Body care','skinova-foot-cream-75ml.png'],
  ['skinova-hair-mask-grape-seed-macadamia-350ml',"Hair Mask Grape Seed Oil & Macadamia Seed Oil","350 ml",196.25,'Hair care','skinova-hair-mask-grape-seed-macadamia-350ml.png'],
  ['skinova-hair-serum-hydrolyzed-wheat-protein-100ml',"Hair Serum Hydrolyzed Wheat Protein","100 ml",213.75,'Hair care','skinova-hair-serum-hydrolyzed-wheat-protein-100ml.png'],
  ['skinova-mattifying-moisturizer-gel-50ml',"Mattifying Moisturizer Gel","50 ml",191.25,'Moisturizers','skinova-mattifying-moisturizer-gel-50ml.png'],
  ['skinova-panthenol-lotion-aloe-vera-150ml',"Panthenol Lotion with Aloe Vera","150 ml",128.75,'Body care','skinova-panthenol-lotion-aloe-vera-150ml.png'],
  ['skinova-repairing-leave-in-conditioner-250ml',"Repairing Leave In Conditioner","250 ml",195,'Hair care','skinova-repairing-leave-in-conditioner-250ml.png'],
  ['skinova-repairing-shampoo-250ml',"Repairing Shampoo","250 ml",195,'Hair care','skinova-repairing-shampoo-250ml.png'],
  ['skinova-urea-cream-plus-20-200ml',"Urea Cream Plus 20%","200 ml",231.25,'Moisturizers','skinova-urea-cream-plus-20-200ml.png'],
  ['skinova-whitening-roll-on-unscented-60ml',"Whitening Roll-On Deodorant Unscented","60 ml",128.75,'Deodorants','skinova-whitening-roll-on-unscented-60ml.png'],
  ['skinova-whitening-roll-on-berries-60ml',"Whitening Roll-On Deodorant Berries","60 ml",128.75,'Deodorants','skinova-whitening-roll-on-berries-60ml.png'],
  ['skinova-whitening-roll-on-elder-rose-60ml',"Whitening Roll-On Deodorant Elder Rose","60 ml",128.75,'Deodorants','skinova-whitening-roll-on-elder-rose-60ml.png'],
].map(([id,name,size,price,category,image])=>({id,name:'Skinova '+name,brand:'Skinova',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/skinova/'+image}));

export { skinova };
