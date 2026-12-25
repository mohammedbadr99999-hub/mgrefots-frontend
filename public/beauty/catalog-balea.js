// Balea collection. Retail prices use the established 1.25 supplier-price multiplier.
const balea = [
  ["balea-gesichtscreme-gel-aqua","Gesichtscreme Gel Aqua","50 ml",475,"Moisturizers"],
  ["balea-gesichtsserum-vitamin-c","Gesichtsserum Vitamin C","30 ml",650,"Serums"],
  ["balea-serum-beauty-expert-plump-und-glow","Serum Beauty Expert Plump & Glow","30 ml",737.5,"Serums"],
  ["balea-handcreme-q10-mit-aprikosenoel-und-lsf15","Handcreme Q10 mit Aprikosenöl und LSF 15","100 ml",400,"Body care"],
  ["balea-fusscreme-mit-urea","Fußcreme mit Urea 10%","100 ml",400,"Body care"],
  ["balea-shampoo-reparierend-beauty-essentials","Shampoo reparierend Beauty Essentials","400 ml",400,"Hair care"],
  ["balea-antitranspirant-deospray-protection-5in1","Antitranspirant Deospray Protection 5in1","200 ml",262.5,"Deodorants"],
  ["balea-augen-roll-on-aqua","Augen Roll-On Aqua","15 ml",475,"Eye care"],
  ["balea-fussmaske-feel-well-mit-litsea-cubeba-und-aprikosenkernoel","Fußmaske Feel Well mit Litsea Cubeba & Aprikosenkernöl","15 ml",187.5,"Masks"],
  ["balea-fussmaske-intensive-sofortpflege","Fußmaske mit Babassu- und Macadamianussöl Intensive Sofortpflege","15 ml",175,"Masks"],
  ["balea-haarmilch-feuchtigkeit","Haarmilch Feuchtigkeit","200 ml",462.5,"Hair care"],
  ["balea-handcreme-glamorous-moment","Handcreme Glamorous Moment","100 ml",387.5,"Body care"],
  ["balea-deospray-parfum-glamorous-moment","Deospray Parfum Glamorous Moment","150 ml",287.5,"Deodorants"],
  ["balea-deospray-golden-blush","Deospray Golden Blush","150 ml",287.5,"Deodorants"],
  ["balea-conditioner-intensivpflege","Conditioner Intensivpflege","300 ml",375,"Hair care"],
  ["balea-leichtkaemmspray","Leichtkämmspray","200 ml",487.5,"Hair care"],
  ["balea-deo-bodyspray-lemon-lover","Deo Bodyspray Lemon Lover","150 ml",287.5,"Deodorants"],
  ["balea-deospray-pink-blossom","Deospray Pink Blossom","150 ml",287.5,"Deodorants"],
  ["balea-deospray-parfum-pure-elegance","Deospray Parfum Pure Elegance","150 ml",287.5,"Deodorants"],
  ["balea-fusscreme-schrundensalbe-urea","Fußcreme Schrundensalbe Urea 25%","50 ml",400,"Body care"],
  ["balea-shampoo-seidenglanz","Shampoo Seidenglanz","300 ml",368.75,"Hair care"],
  ["balea-deospray-sweet-sunshine","Deospray Sweet Sunshine","200 ml",287.5,"Deodorants"],
  ["balea-fusscreme-totes-meer","Fußcreme Totes Meer","100 ml",512.5,"Body care"],
  ["balea-fusssockenmaske-urea-1-paar","Fußsockenmaske Urea","1 pair (2 pieces)",306.25,"Masks"],
].map(([id,name,size,price,category])=>({id,name:'Balea '+name,brand:'Balea',brandGroup:'Imported',size,price,category,image:'/beauty/assets/balea/'+id+'.webp?v=cutout-20261226'}));

export { balea };
