// Disaar — 5 products, 1 Jan 2027, from the imported channel sheet (كل المنتجات - المستورد), sheet2.
// The brand also has Egyptian-channel rows; per the standing instruction the imported rows are the ones published here.
// Price = sheet cost x 1.25: 320->400 for the four 550 g scrub shower gels, 140->175 for the Pomegranate Vitamin E serum 30 ml.
// Sizes proven from the packs: the gels' labels read "550 g (19.40 oz)", the serum's listing is the 30 ml bottle.
// Held: Rose Ceramide Facial Serum — the sheet says 50 ml, but only the 30 ml pack is proven (pack label + listings), so no size was guessed.
// Images: white-background pack shots (cosmeticscourt for the gels, jumia native for the serum), cut to 1400x1800.
const disaar = [
  ['disaar-coconut-scrub-shower-gel-550g',"Coconut Super Whitening Scrub Shower Gel","550 g",400,'Scrubs','disaar-coconut-scrub-shower-gel-550g.webp'],
  ['disaar-papaya-scrub-shower-gel-550g',"Papaya Super Whitening Scrub Shower Gel","550 g",400,'Scrubs','disaar-papaya-scrub-shower-gel-550g.webp'],
  ['disaar-rose-scrub-shower-gel-550g',"Rose Super Whitening Scrub Shower Gel","550 g",400,'Scrubs','disaar-rose-scrub-shower-gel-550g.webp'],
  ['disaar-pomegranate-scrub-shower-gel-550g',"Pomegranate Super Whitening Scrub Shower Gel","550 g",400,'Scrubs','disaar-pomegranate-scrub-shower-gel-550g.webp'],
  ['disaar-pomegranate-vitamin-e-facial-serum-30ml',"Pomegranate Vitamin E Facial Serum","30 ml",175,'Serums','disaar-pomegranate-vitamin-e-facial-serum-30ml.webp']
].map(([id,name,size,price,category,image])=>({id,name:'Disaar '+name,brand:'Disaar',brandGroup:'Imported',size,price,category,image:'/beauty/assets/disaar/'+image}));

export { disaar };
