// Kiara — 14 products, built 2026-12-31 from the Egyptian channel workbook (كل المنتجات - المصري, sheet المنتجات).
// Site price = supplier cost x 1.25: 103 -> 128.75 (60 g emollient), 177.5 -> 221.88 (120 g),
// 197.5 -> 246.88 (eye contour and the four 30 ml serums), 192 -> 240 (both 250 ml cleansers),
// 114 -> 142.5 (the three 60 ml roll-ons), 117 -> 146.25 (Bad Boy 50 g).
// 19 workbook rows collapse to 14 products; the 2 Sep generic rows are superseded by the 28 Oct variant rows.
// Image notes: the dry 60 g emollient is only photographed as a carton on every channel; the pome musk 60 ml
//   shot is the brand's own studio photo (cap off); the cotton candy 60 ml source is small, so it reads soft.
// Images: /beauty/assets/kiara/ — 1400x1800 transparent webp.
const kiara = [
  ['kiara-skin-emollient-cream-normal-dry-60g',"Skin Emollient Cream Normal & Dry","60 g",133.75,'Moisturizers','kiara-emollient-60-dry.webp'],
  ['kiara-skin-emollient-cream-oily-60ml',"Skin Emollient Cream Oily & Acne-Prone","60 ml",133.75,'Moisturizers','kiara-emollient-60-oily.webp'],
  ['kiara-skin-emollient-cream-oily-120g',"Skin Emollient Cream Oily & Acne-Prone","120 g",226.88,'Moisturizers','kiara-emollient-120-oily.webp'],
  ['kiara-eye-contour-cream-30ml',"Eye Contour Cream","30 ml",251.88,'Eye care','kiara-eye-contour-30ml.webp'],
  ['kiara-facial-cleanser-gel-normal-dry-250ml',"Facial Cleanser Gel Normal & Dry","250 ml",245,'Cleansers','kiara-cleanser-250-dry.webp'],
  ['kiara-facial-cleanser-gel-oily-250ml',"Facial Cleanser Gel Oily & Acne-Prone","250 ml",245,'Cleansers','kiara-cleanser-250-oily.webp'],
  ['kiara-hyaluronic-acid-serum-30ml',"Hyaluronic Acid Serum","30 ml",251.88,'Serums','kiara-hyaluronic-30ml.webp'],
  ['kiara-niacinamide-serum-30ml',"Niacinamide Serum","30 ml",251.88,'Serums','kiara-niacinamide-30ml.webp'],
  ['kiara-retinol-serum-30ml',"Retinol Serum","30 ml",251.88,'Serums','kiara-retinol-30ml.webp'],
  ['kiara-vitamin-c-serum-30ml',"Vitamin C Serum","30 ml",251.88,'Serums','kiara-vitamin-c-30ml.webp'],
  ['kiara-whitening-roll-on-cotton-candy-60ml',"Whitening Roll-On Cotton Candy","60 ml",147.5,'Deodorants','kiara-roll-on-cotton-candy.webp'],
  ['kiara-whitening-roll-on-pome-musk-60ml',"Whitening Roll-On Pome Musk","60 ml",147.5,'Deodorants','kiara-roll-on-pome-musk.webp'],
  ['kiara-whitening-roll-on-vanilla-60ml',"Whitening Roll-On Vanilla","60 ml",147.5,'Deodorants','kiara-roll-on-vanilla.webp'],
  ['kiara-whitening-roll-on-bad-boy-50g',"Whitening Roll-On Bad Boy","50 g",151.25,'Deodorants','kiara-roll-on-bad-boy.webp'],
].map(([id,name,size,price,category,image])=>({id,name:'Kiara '+name,brand:'Kiara',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/kiara/'+image}));

export { kiara };
