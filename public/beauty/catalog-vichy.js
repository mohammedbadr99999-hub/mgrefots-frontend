// Vichy — 9 products, built 2026-12-19 from the Sho3la imported workbook (كل المنتجات - المستورد).
// Site price = supplier cost x 1.25, the same rule as the other blocks in catalog.js.
// Sizes and prices confirmed against the supplier channel posts (t.me/sho3laskincare/1641,1649,1657,1726,1731,1736,1740,1745).
// Images: /beauty/assets/vichy/ — transparent 700x900 pack shots.
const vichy = [
  ['vichy-48h-anti-perspirant-roll-on-intense',"48H Anti-Perspirant Treatment Roll-On for Intense Perspiration","50 ml",787.5,'Deodorants','vichy-48h-anti-perspirant-roll-on-intense.png'],
  ['vichy-clinical-control-96h-roll-on',"Clinical Control 96H Anti-Perspirant Roll-On","50 ml",787.5,'Deodorants','vichy-clinical-control-96h-roll-on.png'],
  ['vichy-mineral-deodorant-48h-roll-on',"Mineral Deodorant 48H 0% Alcohol Roll-On","50 ml",787.5,'Deodorants','vichy-mineral-deodorant-48h-roll-on.png'],
  ['vichy-soothing-48h-roll-on',"Soothing 48H Anti-Perspirant Roll-On for Sensitive or Depilated Skin","50 ml",787.5,'Deodorants','vichy-soothing-48h-roll-on.png'],
  ['vichy-stress-resist-72h-roll-on',"Stress Resist 72H Anti-Perspirant Treatment Roll-On","50 ml",787.5,'Deodorants','vichy-stress-resist-72h-roll-on.png'],
  ['vichy-dercos-anti-dandruff-ds-shampoo-dry-hair',"Dercos Anti-Dandruff DS Shampoo for Dry Hair","200 ml",887.5,'Hair care','vichy-dercos-anti-dandruff-ds-shampoo-dry-hair.png'],
  ['vichy-dercos-anti-dandruff-ds-shampoo-normal-oily',"Dercos Anti-Dandruff DS Shampoo for Normal to Oily Hair","200 ml",887.5,'Hair care','vichy-dercos-anti-dandruff-ds-shampoo-normal-oily.png'],
  ['vichy-dercos-energy-aminexil-shampoo',"Dercos Energy+ Aminexil Stimulating Shampoo","200 ml",887.5,'Hair care','vichy-dercos-energy-aminexil-shampoo.png'],
  ['vichy-normaderm-intensive-purifying-cleanser',"Normaderm Intensive Purifying Cleanser","",862.5,'Cleansers','vichy-normaderm-intensive-purifying-cleanser.png'],
].map(([id,name,size,price,category,image])=>({id,name:'Vichy '+name,brand:'Vichy',brandGroup:'Imported',size,price,category,image:'/beauty/assets/vichy/'+image}));

export { vichy };
