// Alejon — 13 products, all of the brand's rows in his Egyptian channel sheet.
// Site price = cost x 1.25 from the sheet (208->260, 560->700, 195->243.75, 267->333.75, 182->227.5,
// 189->236.25, 182->227.5, 208->260, 276.5->345.63, 211->263.75, 170->212.5, 446->557.5, 211->263.75).
// Images: retailer studio shots on white (jumia native fit-in, no upscale beyond what the source holds);
// the white packs (ampoules box, whitening cleanser) carry a baked soft shadow so the edge reads on the pale card.
// Category follows the sheet: فروة الرأس -> Hair care, مرطب وكريم -> Moisturizers, غسول -> Cleansers,
// مقشرات -> Scrubs, عناية بالشعر -> Hair care, حب الشباب والبقع (whitening cleanser) -> Cleansers.
const alejon = [
  ['al-anti-hair-loss-shampoo-200',"Anti Hair Loss Shampoo","200 ml",260,'Hair care','al-anti-hair-loss-shampoo-200.webp'],
  ['al-anti-hair-loss-ampoules-3ml-15',"Anti-Hair Loss Ampoules 3 ml × 15","3 ml × 15",700,'Hair care','al-anti-hair-loss-ampoules-3ml-15.webp'],
  ['al-cica-cream-75',"Cica Cream","75 g",243.75,'Moisturizers','al-cica-cream-75.webp'],
  ['al-cica-lotion-200',"Cica Lotion","200 ml",333.75,'Moisturizers','al-cica-lotion-200.webp'],
  ['al-dry-skin-cleanser-150',"Dry Skin Cleanser","150 ml",227.5,'Cleansers','al-dry-skin-cleanser-150.webp'],
  ['al-facial-moisturizer-gel-75',"Facial Moisturizer Gel","75 g",236.25,'Moisturizers','al-facial-moisturizer-gel-75.webp'],
  ['al-facial-moisturizing-cream-75',"Facial Moisturizing Cream","75 g",227.5,'Moisturizers','al-facial-moisturizing-cream-75.webp'],
  ['al-foot-cream-urea-30-75',"Foot Cream Urea 30%","75 g",260,'Scrubs','al-foot-cream-urea-30-75.webp'],
  ['al-hair-lotion-hair-fall-150',"Hair Lotion Hair Fall Control","150 ml",345.63,'Hair care','al-hair-lotion-hair-fall-150.webp'],
  ['al-oily-skin-cleanser-200',"Oily Skin Cleanser","200 ml",263.75,'Cleansers','al-oily-skin-cleanser-200.webp'],
  ['al-oily-skin-gel-cleanser-150',"Oily Skin Gel Cleanser","150 g",212.5,'Cleansers','al-oily-skin-gel-cleanser-150.webp'],
  ['al-urea-cream-10-200',"Urea Cream 10%","200 g",557.5,'Moisturizers','al-urea-cream-10-200.webp'],
  ['al-whitening-cleanser-200',"Whitening Cleanser","200 ml",263.75,'Cleansers','al-whitening-cleanser-200.webp']
].map(([id,name,size,price,category,image])=>({id,name:'Alejon '+name,brand:'Alejon',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/alejon/'+image}));

export { alejon };
