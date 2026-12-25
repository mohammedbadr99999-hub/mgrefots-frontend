// La Roche-Posay — 1 product, from the Sho3la imported workbook (La Roche-Posay.xlsx).
// Site price = supplier cost x 1.25, the same rule as the other blocks in catalog.js.
// 2026-12-25: Anthelios UVMune 400 Hydrating Cream removed — the supplier marked it sold out (channel message 1307, 13 Sep 2026).
// Images: /beauty/assets/la-roche-posay/ — upload the .webp files from this folder there.
const laRochePosay = [
  ['lrp-anthelios-uvmune-400-oil-control-gel-cream-spf50-50ml',"Anthelios UVMune 400 Oil Control Gel-Cream SPF 50+","50 ml",550.0,'Sun care','anthelios-uvmune-400-oil-control-gel-cream-spf50-50ml.webp'],
].map(([id,name,size,price,category,image])=>({id,name:'La Roche-Posay '+name,brand:'La Roche-Posay',brandGroup:'Imported',size,price,category,image:'/beauty/assets/la-roche-posay/'+image}));

export { laRochePosay };
