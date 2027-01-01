// Dear Hydration — 7 products from his Egyptian channel sheet.
// Site price = cost x 1.25: 134->167.5, 142->177.5, 96->120, 107->133.75, 94->117.5, 70->87.5, 98->122.5.
// The sheet repeats several rows (same product on two dates, sometimes as مجموعة/عرض with a slightly different price);
// one card per real product: the 400 ml cleanser appears twice at 142, the 200 ml cleanser/wash twice at 92.5 and 96,
// the body milk twice at 134, the moisturizing gel twice at 98, the 60 g cream twice at 70. Where two prices existed for
// the same product the Dear Hydration row was used (200 ml wash: 96 -> 120).
// Held: Eye Contour Soft Cream Concealer Medium 30 ml — the site has no makeup category to file it under.
// Images: retailer studio shots on white, u2net cut, pale packs carry a baked soft shadow.
const dearHydration = [
  ['dh-body-milk-blue-vanilla-300',"Body Milk Deep Hydration Blue Vanilla","300 ml",167.5,'Body care','dh-body-milk-blue-vanilla-300.webp'],
  ['dh-facial-cleanser-oily-400',"Facial Cleanser Oily & Acne Prone","400 ml",177.5,'Cleansers','dh-facial-cleanser-oily-400.webp'],
  ['dh-facial-wash-oily-200',"Facial Wash Oily & Acne Prone","200 ml",120,'Cleansers','dh-facial-wash-oily-200.webp'],
  ['dh-lightening-cream-60',"Lightening Cream Alpha Arbutin","60 g",133.75,'Moisturizers','dh-lightening-cream-60.webp'],
  ['dh-moisturizing-cream-200',"Moisturizing Cream Deep Hydration","200 g",117.5,'Moisturizers','dh-moisturizing-cream-200.webp'],
  ['dh-moisturizing-cream-60',"Moisturizing Cream Deep Hydration","60 g",87.5,'Moisturizers','dh-moisturizing-cream-60.webp'],
  ['dh-moisturizing-gel-200',"Moisturizing Gel Soothing","200 g",122.5,'Moisturizers','dh-moisturizing-gel-200.webp']
].map(([id,name,size,price,category,image])=>({id,name:'Dear Hydration '+name,brand:'Dear Hydration',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/dear/'+image}));

export { dearHydration };
