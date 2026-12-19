// L'Oréal — 22 products, built 2026-12-19 from the Sho3la Egyptian workbook (Elvive rows).
// Site price = supplier cost x 1.25, the same rule as the other blocks in catalog.js.
// Images: /beauty/assets/loreal/ — upload the .webp files from this folder there.
const loreal = [
  ['loreal-elvive-glycolic-gloss-shampoo',"Elvive Glycolic Gloss Extra Gloss Shampoo","",236.25,'Hair care','loreal-elvive-glycolic-gloss-shampoo.webp'],
  ['loreal-elvive-glycolic-gloss-conditioner',"Elvive Glycolic Gloss Sealing Conditioner","",193.75,'Hair care','loreal-elvive-glycolic-gloss-conditioner.webp'],
  ['loreal-elvive-dream-long-straight-shampoo',"Elvive Dream Long Straight 72h Straightening Shampoo","",168.75,'Hair care','loreal-elvive-dream-long-straight-shampoo.webp'],
  ['loreal-elvive-extraordinary-oil-midnight-serum',"Elvive Extraordinary Oil Midnight Serum","100 ml",562.5,'Serums','loreal-elvive-extraordinary-oil-midnight-serum.webp'],
  ['loreal-elvive-extraordinary-oil-nourishing-shampoo',"Elvive Extraordinary Oil Nourishing Shampoo","",165.0,'Hair care','loreal-elvive-extraordinary-oil-shampoo.webp'],
  ['loreal-elvive-extraordinary-oil-sublime-serum',"Elvive Extraordinary Oil Sublime Hair Serum","100 ml",562.5,'Serums','loreal-elvive-extraordinary-oil-serum.webp'],
  ['loreal-elvive-fall-resist-break-proof-conditioner',"Elvive Fall Resist Aminexil Break-Proof Conditioner","",182.5,'Hair care','loreal-elvive-fall-resist-conditioner.webp'],
  ['loreal-elvive-fall-resist-oil-replacement',"Elvive Fall Resist With Aminexil Oil Replacement","",168.75,'Hair care','loreal-elvive-fall-resist-oil-replacement.webp'],
  ['loreal-elvive-hyaluron-moisture-shampoo',"Elvive Hyaluron Moisture 72h Moisture Filling Shampoo","",181.25,'Hair care','loreal-elvive-hyaluron-moisture-shampoo.webp'],
  ['loreal-elvive-hyaluron-pure-shampoo',"Elvive Hyaluron Pure 72h Purifying Shampoo","",181.25,'Hair care','loreal-elvive-hyaluron-pure-shampoo.webp'],
  ['loreal-elvive-hyaluron-pure-conditioner',"Elvive Hyaluron Pure 72h Rehydrating Conditioner","",200.0,'Hair care','loreal-elvive-hyaluron-pure-conditioner.webp'],
  ["loreal-elvive-total-repair-5-shampoo","Elvive Total Repair 5 Repairing Shampoo","",165.0,"Hair care","loreal-elvive-total-repair-5-shampoo.webp","Egyptian"],
  ["loreal-elvive-extraordinary-oil-jojoba-shampoo","Elvive Extraordinary Oil Jojoba Intense Nourishing Shampoo","",165.0,"Hair care","loreal-elvive-extraordinary-oil-jojoba-shampoo.webp","Egyptian"],
  ["loreal-elvive-fall-resist-reinforcing-shampoo","Elvive Fall Resist Aminexil Reinforcing Shampoo","",165.0,"Hair care","loreal-elvive-fall-resist-reinforcing-shampoo.webp","Egyptian"],
  ["loreal-men-expert-fresh-extreme-48h","Men Expert Fresh Extreme Anti-Perspirant 48H","250 ml",393.75,"Body care","loreal-men-expert-fresh-extreme-48h.webp","Imported"],
  ["loreal-men-expert-invincible-sport-96h","Men Expert Invincible Sport Anti-Perspirant 96H","250 ml",393.75,"Body care","loreal-men-expert-invincible-sport-96h.webp","Imported"],
  ["loreal-men-expert-thermic-resist-45c","Men Expert Thermic Resist Heat Protect Anti-Perspirant 48H 45C","250 ml",393.75,"Body care","loreal-men-expert-thermic-resist-45c.webp","Imported"],
  ["loreal-micellar-water-3in1-moisturizing-400ml","Micellar Water 3-in-1 Moisturizing (Even for Sensitive Skin)","400 ml",450.0,"Cleanser","loreal-micellar-water-3in1-moisturizing-400ml.webp","Imported"],
  ["loreal-men-expert-shirt-protect-48h","Men Expert Shirt Protect Anti-Perspirant 48H","250 ml",393.75,"Body care","loreal-men-expert-shirt-protect-48h.webp","Imported"],
  ["loreal-men-expert-hydra-energetic-sport-72h","Men Expert Hydra Energetic Extreme Sport Anti-Perspirant 72H","250 ml",393.75,"Body care","loreal-men-expert-hydra-energetic-sport-72h.webp","Imported"],
  ["loreal-men-expert-magnesium-defence-48h","Men Expert Magnesium Defence Hypoallergenic Deodorant 48H","250 ml",393.75,"Body care","loreal-men-expert-magnesium-defence-48h.webp","Imported"],
  ["loreal-elvive-collagen-lifter-shampoo","Elvive Collagen Lifter Volumizing Shampoo","",225.0,"Hair care","loreal-elvive-collagen-lifter-shampoo.webp","Egyptian"],
].map(([id,name,size,price,category,image,group])=>({id,name:"L'Oréal "+name,brand:"L'Oréal",brandGroup:group||'Egyptian',size,price,category,image:'/beauty/assets/loreal/'+image}));

export { loreal };
