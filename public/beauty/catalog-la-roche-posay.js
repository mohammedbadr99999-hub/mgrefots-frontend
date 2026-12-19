// La Roche-Posay — 4 products, built 2026-12-19 from the Sho3la imported workbook (La Roche-Posay.xlsx).
// Site price = supplier cost x 1.25, the same rule as the other blocks in catalog.js.
// Images: /beauty/assets/la-roche-posay/ — upload the .webp files from this folder there.
const laRochePosay = [
  ['lrp-anthelios-uvmune-400-hydrating-cream-spf50-50ml',"Anthelios UVMune 400 Hydrating Cream SPF 50+","50 ml",550.0,'Sun care','anthelios-uvmune-400-hydrating-cream-spf50-50ml.webp'],
  ['lrp-anthelios-uvmune-400-oil-control-gel-cream-spf50-50ml',"Anthelios UVMune 400 Oil Control Gel-Cream SPF 50+","50 ml",550.0,'Sun care','anthelios-uvmune-400-oil-control-gel-cream-spf50-50ml.webp'],
  ['lrp-cicaplast-baume-b5-100ml',"Cicaplast Baume B5+","100 ml",1112.5,'Moisturizers','cicaplast-baume-b5-100ml.webp'],
  ['lrp-effaclar-purifying-foaming-gel-200ml',"Effaclar Purifying Foaming Gel","200 ml",812.5,'Cleansers','effaclar-purifying-foaming-gel-200ml.webp'],
].map(([id,name,size,price,category,image])=>({id,name:'La Roche-Posay '+name,brand:'La Roche-Posay',brandGroup:'Imported',size,price,category,image:'/beauty/assets/la-roche-posay/'+image}));

export { laRochePosay };
