// EQQUALBERRY — 8 products, built 2026-12-19 from the Sho3la imported workbook (كل المنتجات - المستورد).
// Site price = supplier cost x 1.25. Newest dated row wins; the two rows the workbook marks مجموعة/عرض are single products at the supplier, so they publish.
// Images: /beauty/assets/eqqualberry/ — transparent 700x900 pack shots.
const eqqualberry = [
  ['eqqualberry-blue-blow-hyaltoin-flooding-serum-30ml',"Blue Blow Hyaltoin Flooding Serum","30 ml",1050,'Serums','eqqualberry-blue-blow-hyaltoin-flooding-serum-30ml.png'],
  ['eqqualberry-deep-cera-bakuchiol-plumping-serum-30ml',"Deep Cera Bakuchiol Plumping Serum","30 ml",1050,'Serums','eqqualberry-deep-cera-bakuchiol-plumping-serum-30ml.png'],
  ['eqqualberry-glow-filter-vitamin-illuminating-serum-30ml',"Glow Filter Vitamin Illuminating Serum","30 ml",1050,'Serums','eqqualberry-vitamin-illuminating-serum-30ml.png'],
  ['eqqualberry-green-aid-aloe-pdrn-calming-serum-30ml',"Green Aid Aloe PDRN Calming Serum","30 ml",1050,'Serums','eqqualberry-green-aid-aloe-pdrn-calming-serum-30ml.png'],
  ['eqqualberry-lush-blush-nad-peptide-boosting-serum-30ml',"Lush Blush NAD+ Peptide Boosting Serum","30 ml",1050,'Serums','eqqualberry-lush-blush-nad-peptide-boosting-serum-30ml.png'],
  ['eqqualberry-lush-blush-nad-peptide-boosting-cream-50ml',"Lush Blush NAD+ Peptide Boosting Cream","50 ml",1062.5,'Moisturizers','eqqualberry-lush-blush-nad-peptide-boosting-cream-50ml.png'],
  ['eqqualberry-purple-rice-pore-purifying-pack-cleanser-130g',"Purple Rice Pore Purifying Pack Cleanser","130 g",1050,'Cleansers','eqqualberry-purple-rice-pore-purifying-pack-cleanser-130g.png'],
  ['eqqualberry-vitamin-illuminating-cream-50ml',"Vitamin Illuminating Cream","50 ml",1150,'Moisturizers','eqqualberry-vitamin-illuminating-cream-50ml.png'],
].map(([id,name,size,price,category,image])=>({id,name:'EQQUALBERRY '+name,brand:'EQQUALBERRY',brandGroup:'Imported',size,price,category,image:'/beauty/assets/eqqualberry/'+image}));

export { eqqualberry };
