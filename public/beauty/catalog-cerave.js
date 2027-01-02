// CeraVe — 4 products, built 2026-12-19 from the Sho3la imported workbook (CeraVe.xlsx).
// Site price = supplier cost x 1.25, the same rule as the other blocks in catalog.js.
// 2 Jan 2027 (owner price note): Hydrating Cleanser 236 ml 755 -> 655; Foaming Cleanser 236 ml 755 -> 600. Cream 850 unchanged. Lotion 236 ml 767.5 -> 765.
// Images: /beauty/assets/cerave/ — upload the .webp files from this folder there.
const cerave = [
  ['cerave-foaming-cleanser',"Foaming Cleanser For Normal to Oily Skin","236 ml",600,'Cleansers','cerave-foaming-cleanser.webp'],
  ['cerave-hydrating-cleanser',"Hydrating Cleanser For Normal to Dry Skin","236 ml",655,'Cleansers','cerave-hydrating-cleanser.webp'],
  ['cerave-moisturising-cream-340g',"Moisturising Cream for Dry to Very Dry Skin","340 g",850,'Moisturizers','cerave-moisturising-cream-340g.webp'],
  ['cerave-moisturising-lotion',"Moisturising Lotion","236 ml",765,'Moisturizers','cerave-moisturising-lotion.webp'],
].map(([id,name,size,price,category,image])=>({id,name:'CeraVe '+name,brand:'CeraVe',brandGroup:'Imported',size,price,category,image:'/beauty/assets/cerave/'+image}));

export { cerave };
