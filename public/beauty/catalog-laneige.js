// Laneige — 2 products, built 2026-12-19 from the Sho3la imported channel + the imported workbook (كل المنتجات - المستورد).
// Site price = supplier cost x 1.25 (both rows are 150 at the supplier -> 187.5, rounded to 188).
// Count check: the workbook's four rows are two products (EN/AR duplicates); the Egyptian channel has no Laneige posts; the supplier lists exactly these two.
// Images: /beauty/assets/laneige/ — transparent 700x900 single-jar pack shots (Berry from Nice One, Grapefruit from Just My Look).
const laneige = [
  ['laneige-lip-sleeping-mask-berry-20g',"Lip Sleeping Mask Berry","20 g",188,'Lip care','laneige-lip-sleeping-mask-berry-20g.png'],
  ['laneige-lip-sleeping-mask-ex-grapefruit-20g',"Lip Sleeping Mask EX Grapefruit","20 g",188,'Lip care','laneige-lip-sleeping-mask-ex-grapefruit-20g.png'],
].map(([id,name,size,price,category,image])=>({id,name:'Laneige '+name,brand:'Laneige',brandGroup:'Imported',size,price,category,image:'/beauty/assets/laneige/'+image}));

export { laneige };
