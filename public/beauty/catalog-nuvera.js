// Nuvera — 10 products, built 2026-12-19 from the Sho3la Egyptian workbook (Nuvera.xlsx).
// Site price = supplier cost x 1.25, the same rule as the other blocks in catalog.js.
// Images: /beauty/assets/nuvera/ — upload the .webp files from this folder there.
const nuvera = [
  ['nuvera-cream-gel-sunscreen-spf50-50ml',"Cream-Gel Sunscreen SPF 50+ PA+++","50 ml",206.25,'Sun care','nuvera-cream-gel-sunscreen-spf50-50ml.webp'],
  ['nuvera-glyco-clear-toner-200ml',"Glyco-Clear Toner","200 ml",275.0,'Toners','nuvera-glyco-clear-toner-200ml.webp'],
  ['nuvera-sebio-control-cleanser-200ml',"Sebio-Control Cleanser","200 ml",173.75,'Cleansers','nuvera-sebio-control-cleanser-200ml.webp'],
  ['nuvera-urea-lotion-20-200ml',"Urea Lotion 20%","200 ml",202.5,'Moisturizers','nuvera-urea-lotion-20-200ml.webp'],
  ['nuvera-body-splash-cotton-candy-200ml',"Body Splash Cotton Candy","200 ml",200.0,'Mists','nuvera-body-splash-cotton-candy-200ml.webp'],
  ['nuvera-body-splash-sweet-go-200ml',"Body Splash Sweet & Go","200 ml",200.0,'Mists','nuvera-body-splash-sweet-go-200ml.webp'],
  ['nuvera-body-splash-floral-200ml',"Body Splash Floral","200 ml",200.0,'Mists','nuvera-body-splash-floral-200ml.webp'],
  ['nuvera-whitening-roll-on-duo-cotton-candy-60ml',"Whitening Roll on Duo Cotton Candy","60 ml",145.0,'Body care','nuvera-whitening-roll-on-duo-cotton-candy-60ml.webp'],
  ['nuvera-whitening-roll-on-duo-clean-girl-60ml',"Whitening Roll on Duo Clean Girl","60 ml",145.0,'Body care','nuvera-whitening-roll-on-duo-clean-girl-60ml.webp'],
  ['nuvera-whitening-roll-on-duo-sweets-60ml',"Whitening Roll on Duo Sweets","60 ml",145.0,'Body care','nuvera-whitening-roll-on-duo-sweets-60ml.webp'],
].map(([id,name,size,price,category,image])=>({id,name:'Nuvera '+name,brand:'Nuvera',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/nuvera/'+image}));

export { nuvera };
