// Hayah Laboratories — 14 products from the owner's Egyptian sheet (prices are the channel cost).
// Site price = cost x 1.25: 194.5 -> 243.13, 175 -> 218.75, 108 -> 135, 193 -> 241.25, 165 -> 206.25,
// 171 -> 213.75, 82 -> 102.5, 240 -> 300, 173 -> 216.25 (Straline Rich Cleanser, from the channel post 2543).
// The sheet lists 14 rows: two are the same intimate foam at different dates (the newer 175 is used),
// The Melatex Buy-1-Get-1 promo pack is listed at 190 x 1.25 = 237.5 as a 2-piece package; its photo is the
// official single roll-on packshot (the pack is two of that same bottle), not the shop snapshot from the channel.
// brandGroup is Egyptian. Images: official packshots from the brand's own store hayahlaboratories.com,
// cut on transparency at 1000x1200, product ~84% of the height.
// Categories use the site's own keys so the Arabic labels resolve on product pages.
const hayah = [
  ['hayah-cica-lab-soothing-cream',"Cica Lab Soothing Cream","50 ml",243.13,'Moisturizers','hayah-cica-lab-soothing-cream.webp'],
  ['hayah-melatex-intimate-foam',"Melatex Lightening Intimate Foam","200 ml",218.75,'Cleansers','hayah-melatex-intimate-foam.webp'],
  ['hayah-melatex-roll-on-fruity',"Melatex Lightening Roll On Fruity","60 ml",135,'Deodorants','hayah-melatex-roll-on-fruity.webp'],
  ['hayah-melatex-roll-on-lavender',"Melatex Lightening Roll On Lavender","60 ml",135,'Deodorants','hayah-melatex-roll-on-lavender.webp'],
  ['hayah-melatex-roll-on-original',"Melatex Lightening Roll On Original","60 ml",135,'Deodorants','hayah-melatex-roll-on-original.webp'],
  ['hayah-melatex-roll-on-oud',"Melatex Lightening Roll On Oud","60 ml",135,'Deodorants','hayah-melatex-roll-on-oud.webp'],
  ['hayah-sebaclar-hydra-cream',"Sebaclar Hydra Moisturising Compensating Cream","50 ml",243.13,'Moisturizers','hayah-sebaclar-hydra-cream.webp'],
  ['hayah-sebaclar-cleansing-gel',"Sebaclar Purifying Cleansing Gel","200 ml",241.25,'Cleansers','hayah-sebaclar-cleansing-gel.webp'],
  ['hayah-sebaclar-micellar-water',"Sebaclar Purifying Micellar Water","200 ml",206.25,'Cleansers','hayah-sebaclar-micellar-water.webp'],
  ['hayah-straline-hand-cream',"Straline Hand Cream With Omega 3, 6 And 9","75 ml",213.75,'Body care','hayah-straline-hand-cream.webp'],
  ['hayah-straline-lip-balm',"Straline Moisturizing Lip Balm","5 ml",102.5,'Lip care','hayah-straline-lip-balm.webp'],
  ['hayah-straline-rich-cleanser',"Straline Rich Cleanser","200 ml",216.25,'Cleansers','hayah-straline-rich-cleanser.webp'],
  ['hayah-melatex-promo-pack',"Melatex Lightening Roll-On 2-Piece Promo Pack (Buy 1 Get 1 Free)","2 pieces",237.5,'Deodorants','hayah-melatex-roll-on-original.webp'],
  ['hayah-urepar-body-cream',"Urepar Body Cream 10% Urea","200 ml",300,'Body care','hayah-urepar-body-cream.webp']
].map(([id,name,size,price,category,image])=>({id,name:'Hayah '+name,brand:'Hayah Laboratories',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/hayah-laboratories/'+image}));

export { hayah };
