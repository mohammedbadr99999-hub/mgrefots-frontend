// Garnier — 9 products live (2026-12-18). The salicylic 400 ml and the Mythic Olive shampoo are held back for the end of the rollout.
// Cost basis: Sho3la imported workbook (Garnier.xlsx), newest dated row per exact size. Site price = cost x 1.25, the same rule as the other imported blocks in catalog.js.
// Garnier sits in the imported channel, so brandGroup is Imported (the international brands section).
const garnier = [
  ['garnier-micellar-cleansing-water-all-in-1-sensitive-skin-100ml',"Micellar Cleansing Water All-in-1 (Sensitive Skin)","100 ml",130,'Cleansers','garnier-micellar-cleansing-water-all-in-1-sensitive-skin-100ml.webp'],
  ['garnier-micellar-cleansing-water-in-oil-waterproof-makeup-100ml',"Micellar Cleansing Water in Oil (Waterproof Makeup)","100 ml",130,'Cleansers','garnier-micellar-cleansing-water-in-oil-waterproof-makeup-100ml.webp'],
  ['garnier-micellar-cleansing-water-in-oil-waterproof-makeup-400ml',"Micellar Cleansing Water in Oil (Waterproof Makeup)","400 ml",311.25,'Cleansers','garnier-micellar-cleansing-water-in-oil-waterproof-makeup-400ml.webp'],
  ['garnier-skinactive-micellar-vitamin-c-cleansing-water-dull-skin-100ml',"SkinActive Micellar Vitamin C Cleansing Water (Dull Skin)","100 ml",111.25,'Cleansers','garnier-skinactive-micellar-vitamin-c-cleansing-water-dull-skin-100ml.webp'],
  ['garnier-skinactive-micellar-vitamin-c-cleansing-water-dull-skin-400ml',"SkinActive Micellar Vitamin C Cleansing Water (Dull Skin)","400 ml",316.25,'Cleansers','garnier-skinactive-micellar-vitamin-c-cleansing-water-dull-skin-400ml.webp'],
  ['garnier-ultra-doux-avocado-oil-shea-butter-nourishing-shampoo-400ml',"Ultra Doux Avocado Oil & Shea Butter Nourishing Shampoo","400 ml",267.5,'Hair care','garnier-ultra-doux-avocado-oil-shea-butter-nourishing-shampoo-400ml.webp'],
  ['garnier-ultra-doux-almond-milk-hydrating-conditioner-400ml',"Ultra Doux Almond Milk Hydrating Conditioner","400 ml",267.5,'Hair care','garnier-ultra-doux-almond-milk-hydrating-conditioner-400ml.webp'],
  ['garnier-ultra-doux-honey-treasures-repairing-shampoo-400ml',"Ultra Doux Honey Treasures Replenishing Shampoo","400 ml",267.5,'Hair care','garnier-ultra-doux-honey-treasures-repairing-shampoo-400ml.webp'],
  ['garnier-ultra-doux-honey-treasures-repairing-conditioner-400ml',"Ultra Doux Honey Treasures Reconstructing Conditioner","400 ml",267.5,'Hair care','garnier-ultra-doux-honey-treasures-repairing-conditioner-400ml.webp'],
  ['garnier-micellar-salicylic-400ml',"Micellar Cleansing Water Salicylic (Blemish-Prone Skin)","400 ml",311.25,'Cleansers','garnier-micellar-salicylic-400ml.webp'],
].map(([id,name,size,price,category,image])=>({id,name:'Garnier '+name,brand:'Garnier',brandGroup:'Imported',size,price,category,image:'/beauty/assets/garnier/'+image}));

export { garnier };
