// SKINSIDE — 5 products, 1 Jan 2027, from the Egyptian channel sheet (كل المنتجات - المصري), sheet2.
// Prices = sheet cost x 1.25: 150 -> 187.50 (cleanser), 130 -> 162.50 (moisturizer), 143 -> 178.75 (body milk),
// 185 -> 231.25 for each serum. The sheet leaves every size blank; sizes come from the brand's own store (skinsidelabs.com)
// and the retail listings: cleanser 125 ml, daily moisturizer 50 ml, body milk 200 ml, both serums 25 ml (jumia/amazon).
// Categories: حب الشباب والبقع -> Cleansers for the 3-in-1 wash, مرطب وكريم -> Moisturizers, عناية بالجسم -> Body care,
// سيروم وأمبول -> Serums. The niacinamide row is typed مجموعة/عرض in the sheet but every retailer sells it as a single 25 ml serum.
const skinside = [
  ['skinside-reboost-3in1-lightening-cleanser-125ml',"Reboost 3 in 1 Lightening Cleanser","125 ml",187.5,'Cleansers','skinside-reboost-3in1-lightening-cleanser-125ml.webp'],
  ['skinside-hydrate-daily-moisturizer-50ml',"Hydrate Daily Moisturizer Hyaluronic Acid","50 ml",162.5,'Moisturizers','skinside-hydrate-daily-moisturizer-50ml.webp'],
  ['skinside-hydrate-nourishing-body-milk-200ml',"Hydrate Nourishing Body Milk Hyaluronic Acid + Niacinamide","200 ml",178.75,'Body care','skinside-hydrate-nourishing-body-milk-200ml.webp'],
  ['skinside-blemish-free-pore-refining-serum-25ml',"Blemish Free Pore Refining Serum Niacinamide 10% + Zinc 1%","25 ml",231.25,'Serums','skinside-blemish-free-pore-refining-serum-25ml.webp'],
  ['skinside-replump-booster-serum-25ml',"Replump Booster Serum Hyaluronic Acid + Vitamin B5","25 ml",231.25,'Serums','skinside-replump-booster-serum-25ml.webp']
].map(([id,name,size,price,category,image])=>({id,name:'SKINSIDE '+name,brand:'SKINSIDE',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/skinside/'+image}));

export { skinside };
