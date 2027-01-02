// La Roche-Posay — imported catalog.
// Site price = supplier cost x 1.25, the same rule as the other blocks in catalog.js.
// 2026-12-25: Cicaplast and Effaclar are displayed as currently unavailable.
// Images: /beauty/assets/la-roche-posay/ — upload the .webp files from this folder there.
const laRochePosay = [
  ['lrp-anthelios-uvmune-400-hydrating-cream-spf50-50ml',"Anthelios UVMune 400 Hydrating Cream SPF 50+","50 ml",550,'Sun care','lrp-anthelios-uvmune-400-hydrating-cream-spf50-50ml.webp'],
  ['lrp-anthelios-uvmune-400-oil-control-gel-cream-spf50-50ml',"Anthelios UVMune 400 Oil Control Gel-Cream SPF 50+","50 ml",555,'Sun care','anthelios-uvmune-400-oil-control-gel-cream-spf50-50ml.webp'],
  ['lrp-cicaplast-baume-b5-100ml',"Cicaplast Baume B5+","100 ml",1117.5,'Moisturizers','cicaplast-baume-b5-100ml.webp'],
  ['lrp-effaclar-purifying-foaming-gel-200ml',"Effaclar Purifying Foaming Gel","200 ml",817.5,'Cleansers','effaclar-purifying-foaming-gel-200ml.webp'],
].map(([id,name,size,price,category,image])=>({id,available:!['lrp-cicaplast-baume-b5-100ml','lrp-effaclar-purifying-foaming-gel-200ml'].includes(id),name:'La Roche-Posay '+name,brand:'La Roche-Posay',brandGroup:'Imported',size,price,category,image:'/beauty/assets/la-roche-posay/'+image}));

export { laRochePosay };
