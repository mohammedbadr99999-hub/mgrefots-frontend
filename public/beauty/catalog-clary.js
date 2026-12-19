// Clary — 9 products, built 2026-12-19 from the Sho3la Egyptian workbook (كل المنتجات - المصري), rows 171-181.
// Site price = supplier cost x 1.25.
// Two workbook rows are sets, not single units, and do not go live: the shampoo+conditioner+mask bundle (650)
// and the shampoo+hair mask offer (435).
// Images: /beauty/assets/clary/ — transparent 700x900 pack shots.
const clary = [
  ['clary-fresh-scalp-scrub-procapil-matcha-300ml',"Fresh Scalp Scrub Procapil & Matcha","300 ml",331.88,'Hair care','clary-fresh-scalp-scrub-procapil-matcha-300ml.png'],
  ['clary-hair-fall-control-booster-shot-procapil-30ml',"Hair Fall Control Booster Shot with Procapil 5%","30 ml",431.25,'Hair care','clary-hair-fall-control-booster-shot-procapil-30ml.png'],
  ['clary-hair-fall-control-conditioner-300ml',"Hair Fall Control Conditioner","300 ml",293.13,'Hair care','clary-hair-fall-control-conditioner-300ml.png'],
  ['clary-hair-fall-control-serum-100ml',"Hair Fall Control Serum","100 ml",318.75,'Hair care','clary-hair-fall-control-serum-100ml.png'],
  ['clary-hair-fall-control-shampoo-300ml',"Hair Fall Control Shampoo","300 ml",280.63,'Hair care','clary-hair-fall-control-shampoo-300ml.png'],
  ['clary-hair-fall-control-spray-200ml',"Hair Fall Control Spray","200 ml",382.5,'Hair care','clary-hair-fall-control-spray-200ml.png'],
  ['clary-hair-mask-with-procapil-300ml',"Hair Mask with Procapil","300 ml",323.13,'Hair care','clary-hair-mask-with-procapil-300ml.png'],
  ['clary-hydrating-hair-mist-hair-affair-200ml',"Hydrating Hair Mist Hair Affair","200 ml",177.5,'Hair care','clary-hydrating-hair-mist-hair-affair-200ml.png'],
  ['clary-leave-in-cream-procapil-aquaxyl-300g',"Leave In Cream Procapil & Aquaxyl","300 g",289.38,'Hair care','clary-leave-in-cream-procapil-aquaxyl-300g.png'],
].map(([id,name,size,price,category,image])=>({id,name:'Clary '+name,brand:'Clary',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/clary/'+image}));

export { clary };
