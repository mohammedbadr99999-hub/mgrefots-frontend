// Biodance — 2 products, built 2026-12-19 from the Sho3la imported workbook (كل المنتجات - المستورد).
// Site price = supplier cost x 1.25 (both rows are 220 at the supplier).
// Count check: the workbook's three rows are two products - the pink-collagen row duplicates Bio-Collagen 34 g; the Egyptian channel has no Biodance posts.
// Images: /beauty/assets/biodance/ — transparent 700x900 single-sachet pack shots; the official site only sells 4/8/16-mask boxes, so single sachets came from a single-unit retailer listing.
const biodance = [
  ['biodance-bio-collagen-real-deep-mask-34g',"Bio-Collagen Real Deep Mask","34 g",275,'Masks','biodance-bio-collagen-real-deep-mask-34g.png'],
  ['biodance-rejuvenating-caviar-pdrn-real-deep-mask-34g',"Rejuvenating Caviar PDRN Real Deep Mask","34 g",275,'Masks','biodance-rejuvenating-caviar-pdrn-real-deep-mask-34g.png'],
].map(([id,name,size,price,category,image])=>({id,name:'Biodance '+name,brand:'Biodance',brandGroup:'Imported',size,price,category,image:'/beauty/assets/biodance/'+image}));

export { biodance };
