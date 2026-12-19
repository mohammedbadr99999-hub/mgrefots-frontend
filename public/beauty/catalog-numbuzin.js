// Numbuzin — 7 products, built 2026-12-19 from the Sho3la imported workbook (كل المنتجات - المستورد), rows 596-612.
// Site price = supplier cost x 1.25. Newest dated row wins; EN/AR duplicate rows collapse to one product.
// Sizes confirmed on the brand's own store (us.numbuzin.com) and on Egyptian retailers.
// Images: /beauty/assets/numbuzin/ — transparent 700x900 pack shots.
const numbuzin = [
  ['numbuzin-no5-glutathione-vitamin-tone-up-sun-serum-30ml',"No.5 Glutathione Vitamin Tone-up Sun Serum","30 ml",1000,'Sun care','numbuzin-no5-glutathione-vitamin-tone-up-sun-serum-30ml.png'],
  ['numbuzin-no5-glutathione-vitamin-concentrated-serum-30ml',"No.5+ Glutathione Vitamin Concentrated Serum","30 ml",1062.5,'Serums','numbuzin-no5-glutathione-vitamin-concentrated-serum-30ml.png'],
  ['numbuzin-no5-vitamin-glutathione-dark-spot-laser-cream-50ml',"No.5+ Vitamin Glutathione Dark Spot Laser Cream","50 ml",1000,'Moisturizers','numbuzin-no5-vitamin-glutathione-dark-spot-laser-cream-50ml.png'],
  ['numbuzin-no9-nad-bio-lifting-sil-essence-50ml',"No.9 NAD+ BIO Lifting-sil Essence","50 ml",1062.5,'Serums','numbuzin-no9-nad-bio-lifting-sil-essence-50ml.png'],
  ['numbuzin-no9-nad-peptides-dewy-sun-essence-spf50-50ml',"No.9 NAD+ Peptides Dewy Sun Essence SPF50+ PA++++","50 ml",812.5,'Sun care','numbuzin-no9-nad-peptides-dewy-sun-essence-spf50-50ml.png'],
  ['numbuzin-no9-nmn-collagen-under-eye-patches-5-pairs',"No.9 NMN Collagen Under Eye Patches","5 pairs",875,'Eye care','numbuzin-no9-nmn-collagen-under-eye-patches-5-pairs.png'],
  ['numbuzin-no9-nad-pdrn-glow-boosting-toner-150ml',"No.9+ NAD+ PDRN Glow Boosting Toner","150 ml",1025,'Toners','numbuzin-no9-nad-pdrn-glow-boosting-toner-150ml.png'],
].map(([id,name,size,price,category,image])=>({id,name:'Numbuzin '+name,brand:'Numbuzin',brandGroup:'Imported',size,price,category,image:'/beauty/assets/numbuzin/'+image}));

export { numbuzin };
