// L'Oréal — 11 products so far, built 2026-12-19 from the Sho3la Egyptian workbook (Elvive rows).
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
].map(([id,name,size,price,category,image])=>({id,name:"L'Oréal "+name,brand:"L'Oréal",brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/loreal/'+image}));

export { loreal };
