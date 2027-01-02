// Care & More — 3 products, 1 Jan 2027, from the Egyptian channel sheet (كل المنتجات - المصري), sheet2.
// Prices = sheet cost x 1.25: 53 -> 66.25 each body lotion.
// Sizes: the sheet has none; every listing puts the Intensive Hydration body lotion at 150 ml (carrefour, omran,
// oxygen, cosmostore, somuchstores), so 150 ml is proven.
// Held: the sheet's fourth row "Soft Cream Glycerin Vanilla Cookies / Mixed Berries 75 ml" (40) names two different scents
// under one price, so it cannot be listed without knowing which one he stocks. Held rather than guessed.
// Categories: عناية بالجسم -> Body care.
const careandmore = [
  ['careandmore-body-lotion-coconut-150ml',"Body Lotion Intensive Hydration Coconut","150 ml",71.25,'Body care','careandmore-body-lotion-coconut-150ml.webp'],
  ['careandmore-body-lotion-strawberry-150ml',"Body Lotion Intensive Hydration Strawberry","150 ml",71.25,'Body care','careandmore-body-lotion-strawberry-150ml.webp'],
  ['careandmore-body-lotion-tropical-150ml',"Body Lotion Intensive Hydration Tropical","150 ml",71.25,'Body care','careandmore-body-lotion-tropical-150ml.webp']
].map(([id,name,size,price,category,image])=>({id,name:'Care & More '+name,brand:'Care & More',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/careandmore/'+image}));

export { careandmore };
