// ACM — 4 products, 1 Jan 2027, from the imported channel sheet (كل المنتجات - المستورد), sheet2.
// Price = sheet cost x 1.25: 560->700 (Dépiwhite Advanced 40 ml), 525->656.25 (Novophane Chronic lotion 100 ml),
// 645->806.25 (Novophane Reactional lotion 100 ml), 555->693.75 (Sébionex Hydra 40 ml).
// The sheet lists Dépiwhite Advanced 40 ml twice (450 on 2026-07-20, 560 on 2026-12-03): the newer price is the one used.
// Held: "ACM Dépiwhite Advanced" and "Dépiwhite.M SPF50+" carry no size in the sheet, and Novophane Hair & Nails capsules
// have no honest category on this site (no supplements key).
// Categories: the anti-brown-spot cream and the Sébionex repair cream are Moisturizers, the two Novophane lotions are Hair care.
// Images: the brand's own store (labo-acm.com) pack shots sit on a light grey studio background, so all four are cut with u2net.
const acm = [
  ['acm-depiwhite-advanced-cream-40ml',"Dépiwhite Advanced Intensive Anti-Brown Spot Cream","40 ml",705,'Moisturizers','acm-depiwhite-advanced-cream-40ml.webp'],
  ['acm-novophane-hair-nails-60-capsules',"Novophane Hair & Nails Food Supplement","60 capsules",1187.5,'Hair care','acm-novophane-hair-nails-60-capsules.webp'],
  ['acm-novophane-chronic-anti-hair-loss-lotion-100ml',"Novophane Chronic Anti-Hair Loss Lotion","100 ml",661.25,'Hair care','acm-novophane-chronic-anti-hair-loss-lotion-100ml.webp'],
  ['acm-novophane-reactional-anti-hair-loss-lotion-100ml',"Novophane Reactional Anti-Hair Loss Lotion","100 ml",811.25,'Hair care','acm-novophane-reactional-anti-hair-loss-lotion-100ml.webp'],
  ['acm-sebionex-hydra-repairing-cream-40ml',"Sébionex Hydra Moisturising Repairing Cream","40 ml",698.75,'Moisturizers','acm-sebionex-hydra-repairing-cream-40ml.webp']
].map(([id,name,size,price,category,image])=>({id,name:'ACM '+name,brand:'ACM',brandGroup:'Imported',size,price,category,image:'/beauty/assets/acm/'+image}));

export { acm };
