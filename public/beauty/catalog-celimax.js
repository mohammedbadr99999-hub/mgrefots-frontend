// Celimax — 4 products, built 2026-12-19 from the Sho3la imported workbook (كل المنتجات - المستورد).
// Site price = supplier cost x 1.25. Newest dated supplier post wins per product.
// Count check: the Sho3la imported channel carries only these 4 Celimax products, and the Egyptian channel (sho3laskincareegypt1) has no Celimax posts at all.
// Images: /beauty/assets/celimax/ — transparent 700x900 pack shots.
const celimax = [
  ['celimax-retinal-shot-tightening-booster-15ml',"Retinal Shot Tightening Booster","15 ml",637.5,'Serums','celimax-retinal-shot-tightening-booster-15ml.png'],
  ['celimax-the-vita-a-retinol-shot-tightening-serum-30ml',"The Vita-A Retinol Shot Tightening Serum","30 ml",875,'Serums','celimax-vita-a-retinol-shot-tightening-serum-30ml.png'],
  ['celimax-retinal-shot-tightening-dual-cream-50ml',"Retinal Shot Tightening Dual Cream","50 ml",1012.5,'Moisturizers','celimax-retinal-shot-tightening-dual-cream-50ml.png'],
  ['celimax-pore-dark-spot-brightening-cream-35ml',"Pore + Dark Spot Brightening Cream","35 ml",850,'Moisturizers','celimax-pore-dark-spot-brightening-cream-35ml.png'],
].map(([id,name,size,price,category,image])=>({id,name:'Celimax '+name,brand:'Celimax',brandGroup:'Imported',size,price,category,image:'/beauty/assets/celimax/'+image}));

export { celimax };
