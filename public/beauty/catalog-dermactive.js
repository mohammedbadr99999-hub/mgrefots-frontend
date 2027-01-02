// Dermactive — 22 products, built 2026-12-18 from the Sho3la workbook (Dermactive.xlsx).
// Site price = supplier cost x 1.25, the same rule as the other blocks in catalog.js.
// Images: /beauty/assets/dermactive/ — upload the .webp files from this folder there.
const dermactive = [
  ['dermactive-acti-solaire-melting-cream-spf-50-50ml',"Acti Solaire Melting Cream SPF 50+","50 ml",275.62,'Sun care','dermactive-acti-solaire-melting-cream-spf-50-50ml.webp'],
  ['dermactive-acti-solaire-ultra-fluid-spf-50-50ml',"Acti Solaire Ultra Fluid SPF 50+","50 ml",286.25,'Sun care','dermactive-acti-solaire-ultra-fluid-spf-50-50ml.webp'],
  ['dermactive-acti-clear-correcting-serum-30ml',"Acti-Clear Correcting Serum","30 ml",253.75,'Serums','dermactive-acti-clear-correcting-serum-30ml.webp'],
  ['dermactive-acti-clear-gentle-cleansing-foaming-gel-200ml',"Acti-Clear Gentle Cleansing Foaming Gel","200 ml",188.75,'Cleansers','dermactive-acti-clear-gentle-cleansing-foaming-gel-200ml.webp'],
  ['dermactive-acti-clear-gentle-cleansing-foaming-gel-250ml',"Acti-Clear Gentle Cleansing Foaming Gel","250 ml",212.5,'Cleansers','dermactive-acti-clear-gentle-cleansing-foaming-gel-250ml.webp'],
  ['dermactive-acti-clear-global-ac-cream-gel-50ml',"Acti-Clear Global AC Cream Gel","50 ml",225.62,'Moisturizers','dermactive-acti-clear-global-ac-cream-gel-50ml.webp'],
  ['dermactive-acti-clear-hydra-mattifying-cream-gel-50ml',"Acti-Clear Hydra-Mattifying Cream Gel","50 ml",185,'Moisturizers','dermactive-acti-clear-hydra-mattifying-cream-gel-50ml.webp'],
  ['dermactive-acti-glow-anti-aging-radiance-booster-serum-30ml',"Acti-Glow Anti-Aging Radiance Booster Serum","30 ml",242.5,'Serums','dermactive-acti-glow-anti-aging-radiance-booster-serum-30ml.webp'],
  ['dermactive-acti-repair-cica-cream-50ml',"Acti-Repair Cica Cream","50 ml",185,'Moisturizers','dermactive-acti-repair-cica-cream-50ml.webp'],
  ['dermactive-acti-repair-emollient-extreme-200ml',"Acti-Repair Emollient Extreme","200 ml",281.25,'Moisturizers','dermactive-acti-repair-emollient-extreme-200ml.webp'],
  ['dermactive-acti-repair-moisturizing-hydro-gel-50ml',"Acti-Repair Moisturizing Hydro Gel","50 ml",185,'Moisturizers','dermactive-acti-repair-moisturizing-hydro-gel-50ml.webp'],
  ['dermactive-acti-repair-smoothing-cream-200ml',"Acti-Repair Smoothing Cream","200 ml",289.38,'Moisturizers','dermactive-acti-repair-smoothing-cream-200ml.webp'],
  ['dermactive-acti-repair-soothing-cleansing-gel-200ml',"Acti-Repair Soothing Cleansing Gel","200 ml",188.75,'Cleansers','dermactive-acti-repair-soothing-cleansing-gel-200ml.webp'],
  ['dermactive-acti-white-brightening-correcting-serum-30ml',"Acti-White Brightening Correcting Serum","30 ml",253.75,'Serums','dermactive-acti-white-brightening-correcting-serum-30ml.webp'],
  ['dermactive-acti-white-brightening-foaming-gel-200ml',"Acti-White Brightening Foaming Gel","200 ml",188.75,'Cleansers','dermactive-acti-white-brightening-foaming-gel-200ml.webp'],
  ['dermactive-acti-white-depigmenting-cream-50ml',"Acti-White Depigmenting Cream","50 ml",190,'Moisturizers','dermactive-acti-white-depigmenting-cream-50ml.webp'],
  ['dermactive-acti-white-eye-contour-care-cream-gel-15ml',"Acti-White Eye Contour Care Cream Gel","15 ml",198.12,'Eye care','dermactive-acti-white-eye-contour-care-cream-gel-15ml.webp'],
  ['dermactive-tricho-act-anti-dandruff-ds-shampoo-200ml',"Tricho-Act Anti-Dandruff DS Shampoo","200 ml",191.25,'Hair care','dermactive-tricho-act-anti-dandruff-ds-shampoo-200ml.webp'],
  ['dermactive-tricho-act-anti-hair-loss-lotion-concentrate-120ml',"Tricho-Act Anti-Hair Loss Lotion Concentrate","120 ml",225.62,'Hair care','dermactive-tricho-act-anti-hair-loss-lotion-concentrate-120ml.webp'],
  ['dermactive-ultra-solaire-hydro-protect-mist-spf-50-150ml',"Ultra Solaire Hydro-Protect Mist SPF 50+","150 ml",277.5,'Sun care','dermactive-ultra-solaire-hydro-protect-mist-spf-50-150ml.webp'],
].map(([id,name,size,price,category,image])=>({id,name:'Dermactive '+name,brand:'Dermactive',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/dermactive/'+image}));

export { dermactive };
