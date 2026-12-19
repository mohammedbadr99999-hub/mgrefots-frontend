// CeraVe — 4 products, built 2026-12-19 from the Sho3la imported workbook (CeraVe.xlsx).
// Site price = supplier cost x 1.25, the same rule as the other blocks in catalog.js.
// Images: /beauty/assets/cerave/ — upload the .webp files from this folder there.
const cerave = [
  ['cerave-foaming-cleanser',"Foaming Cleanser For Normal to Oily Skin","236 ml",750.0,'Cleansers','cerave-foaming-cleanser.webp'],
  ['cerave-hydrating-cleanser',"Hydrating Cleanser For Normal to Dry Skin","236 ml",750.0,'Cleansers','cerave-hydrating-cleanser.webp'],
  ['cerave-moisturising-cream-340g',"Moisturising Cream for Dry to Very Dry Skin","340 g",918.75,'Moisturizers','cerave-moisturising-cream-340g.webp'],
  ['cerave-moisturising-lotion',"Moisturising Lotion","236 ml",762.5,'Moisturizers','cerave-moisturising-lotion.webp'],
].map(([id,name,size,price,category,image])=>({id,name:'CeraVe '+name,brand:'CeraVe',brandGroup:'Imported',size,price,category,image:'/beauty/assets/cerave/'+image}));

export { cerave };
