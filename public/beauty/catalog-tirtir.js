// TIRTIR — 4 products, built 2026-12-19 from the Sho3la imported workbook (كل المنتجات - المستورد).
// Site price = supplier cost x 1.25. Newest dated supplier post wins per product; the ampoule's three posts collapse to one 40 ml row at the newest price.
// Count check: the Sho3la imported channel carries only these 4 TIRTIR products, and the Egyptian channel (sho3laskincareegypt1) has no TIRTIR posts.
// Images: /beauty/assets/tirtir/ — transparent 700x900 pack shots, each showing its own size on the label.
const tirtir = [
  ['tirtir-ceramic-milk-ampoule-30ml',"Ceramic Milk Ampoule 30 ml","30 ml",1250,'Serums','tirtir-ceramic-milk-ampoule-30ml.png'],
  ['tirtir-ceramic-milk-ampoule-40ml',"Ceramic Milk Ampoule 40 ml","40 ml",1437.5,'Serums','tirtir-ceramic-milk-ampoule-40ml.png'],
  ['tirtir-milk-skin-toner-150ml',"Milk Skin Toner","150 ml",1362.5,'Toners','tirtir-milk-skin-toner-150ml.png'],
  ['tirtir-milk-skin-toner-light-150ml',"Milk Skin Toner Light","150 ml",1375,'Toners','tirtir-milk-skin-toner-light-150ml.png'],
].map(([id,name,size,price,category,image])=>({id,name:'TIRTIR '+name,brand:'TIRTIR',brandGroup:'Imported',size,price,category,image:'/beauty/assets/tirtir/'+image}));

export { tirtir };
