// BG — 9 products from his Egyptian channel sheet. Price = sheet cost x 1.25, rounded to piastres:
// 145->181.25 (Cicasilk 120 g), 176->220 (AC.NET toner 200 ml), 182->227.5 (both Redenso shampoos 200 ml),
// 94->117.5 (Dry Skin Cleanser 200 ml), 212->265 (Sensitive Skin Cleanser 200 ml), 215->268.75 (Redenso cream 100 g),
// 519->648.75 (Whitening Cream 30 ml), 93->116.25 (Micellar Water 100 ml).
// Categories are the site's own keys: the sheet's فروة الرأس is Hair care, غسول / مكياج are Cleansers, مقشرات for the
// AC.NET toner is Toners (it is a salicylic toner, not a scrub), مرطب وكريم and the whitening cream are Moisturizers.
// Images: the brand's own store (bgcosmetics.org) pack shots, except the Micellar Water: the brand photo is the 200 ml
// bottle and his row is the 100 ml pack, so that card uses the 100 ml bottle shot from the jumia listing.
const bg = [
  ['bg-cicasilk-lotion',"Cicasilk Lotion Skin Soothing After Laser","120 g",181.25,'Moisturizers','bg-cicasilk-lotion.webp'],
  ['bg-acnet-toner',"AC.NET Skin Toner for Oily and Acne Prone Skin","200 ml",220,'Toners','bg-acnet-toner.webp'],
  ['bg-redenso-hairloss-shampoo',"Redenso Anti-Hair Loss Shampoo","200 ml",227.5,'Hair care','bg-redenso-hairloss-shampoo.webp'],
  ['bg-redenso-dandruff-shampoo',"Redenso Anti-Dandruff Shampoo","200 ml",227.5,'Hair care','bg-redenso-dandruff-shampoo.webp'],
  ['bg-dry-skin-cleanser',"Dry Skin Cleanser","200 ml",117.5,'Cleansers','bg-dry-skin-cleanser.webp'],
  ['bg-sensitive-skin-cleanser',"Sensitive Skin Cleanser","200 ml",265,'Cleansers','bg-sensitive-skin-cleanser.webp'],
  ['bg-redenso-hairloss-cream',"Redenso Anti-Hair Loss Cream","100 g",268.75,'Hair care','bg-redenso-hairloss-cream.webp'],
  ['bg-whitening-cream',"Whitening Cream","30 ml",648.75,'Moisturizers','bg-whitening-cream.webp'],
  ['bg-micellar-water',"Micellar Water All in One","100 ml",116.25,'Cleansers','bg-micellar-water.webp']
].map(([id,name,size,price,category,image])=>({id,name:'BG '+name,brand:'BG',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/bg/'+image}));

export { bg };
