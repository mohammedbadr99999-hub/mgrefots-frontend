// Dermaelle — 20 products, built 2026-12-18 from the Sho3la Egyptian workbook (Dermaelle.xlsx,
// newest dated row per product; the 44 rows are 20 products plus duplicates and older Arabic listings).
// Site price = supplier cost x 1.25. Images: /beauty/assets/dermaelle/.
const dermaelle = [
  ['dermaelle-hyalubalance-acne-prone-skin-cream-60ml',"HyaluBalance Acne-Prone Skin Advanced Cream","60 ml",222.5,'Moisturizers','dermaelle-hyalubalance-acne-prone-skin-cream-60ml.webp'],
  ['dermaelle-advanced-vitamin-c-15-serum-30ml',"Advanced Serum Brightening Vitamin C 15%","30 ml",317.5,'Serums','dermaelle-advanced-vitamin-c-15-serum-30ml.webp'],
  ['dermaelle-advanced-glycolic-acid-10-serum-30ml',"Advanced Serum Glycolic Acid 10%","30 ml",305,'Serums','dermaelle-advanced-glycolic-acid-10-serum-30ml.webp'],
  ['dermaelle-advanced-hyaluronic-acid-2-5-serum-30ml',"Advanced Serum Hyaluronic Acid 2.5%","30 ml",227.5,'Serums','dermaelle-advanced-hyaluronic-acid-2-5-serum-30ml.webp'],
  ['dermaelle-advanced-niacinamide-10-serum-30ml',"Advanced Serum Niacinamide 10%","30 ml",273.13,'Serums','dermaelle-advanced-niacinamide-10-serum-30ml.webp'],
  ['dermaelle-advanced-niacinamide-5-serum-30ml',"Advanced Serum Niacinamide 5%","30 ml",242.5,'Serums','dermaelle-advanced-niacinamide-5-serum-30ml.webp'],
  ['dermaelle-advanced-skinbooster-microneedling-serum-30ml',"Advanced Skin-Booster Microneedling Serum","30 ml",413.75,'Serums','dermaelle-advanced-skinbooster-microneedling-serum-30ml.webp'],
  ['dermaelle-cica-repair-intensive-cica-cream-60ml',"Cica+ Repair Intensive Cica Cream","60 ml",218.13,'Moisturizers','dermaelle-cica-repair-intensive-cica-cream-60ml.webp'],
  ['dermaelle-cica-repair-body-lotion-200ml',"Cica+ Repair Barrier Body Lotion","200 ml",229.38,'Body care','dermaelle-cica-repair-body-lotion-200ml.webp'],
  ['dermaelle-glyco-glycolic-acid-toner-350ml',"Glyco Glycolic Acid Toner","350 ml",261.25,'Toners','dermaelle-glyco-glycolic-acid-toner-350ml.webp'],
  ['dermaelle-hyalu-repair-facial-cleanser-200ml',"Hyalu Repair Barrier Restore Facial Cleanser","200 ml",150.63,'Cleansers','dermaelle-hyalu-repair-facial-cleanser-200ml.webp'],
  ['dermaelle-hyalu-repair-cica-water-mist-200ml',"Hyalu Repair Soothing Cica Water Mist","200 ml",202.5,'Mists','dermaelle-hyalu-repair-cica-water-mist-200ml.webp'],
  ['dermaelle-hyalu-solaire-invisible-fluid-spf50-60ml',"Hyalu Solaire Invisible Fluid SPF 50+","60 ml",198.75,'Sun care','dermaelle-hyalu-solaire-invisible-fluid-spf50-60ml.webp'],
  ['dermaelle-hyalu-white-brightening-foaming-cleanser-200ml',"Hyalu White W+ Brightening Foaming Cleanser","200 ml",159.38,'Cleansers','dermaelle-hyalu-white-brightening-foaming-cleanser-200ml.webp'],
  ['dermaelle-hyalu-white-brightening-feminine-wash-200ml',"Hyalu White W+ Brightening Feminine Wash","200 ml",154.38,'Cleansers','dermaelle-hyalu-white-brightening-feminine-wash-200ml.webp'],
  ['dermaelle-hyalu-white-face-neck-cream-60ml',"Hyalu White W+ Double Repair Face & Neck Cream","60 ml",225,'Moisturizers','dermaelle-hyalu-white-face-neck-cream-60ml.webp'],
  ['dermaelle-hyalu-white-sensitive-area-cream-60ml',"Hyalu White W+ Intimate Bright Sensitive Area Cream","60 ml",202.5,'Moisturizers','dermaelle-hyalu-white-sensitive-area-cream-60ml.webp'],
  ['dermaelle-hyalu-white-anti-dark-knuckles-cream',"Hyalu White W+ Targeted Brightening Anti-Dark Knuckles Cream","150 ml",203.75,'Moisturizers','dermaelle-hyalu-white-anti-dark-knuckles-cream.webp'],
  ['dermaelle-nia-radiance-toner-350ml',"Micellar Water Radiance Boosting Toner","350 ml",176.25,'Toners','dermaelle-nia-radiance-toner-350ml.webp'],
  ['dermaelle-nia-cleansing-gel-200ml',"Nia Cleanser Niacinamide Cleansing Gel","200 ml",157.5,'Cleansers','dermaelle-nia-cleansing-gel-200ml.webp'],
].map(([id,name,size,price,category,image])=>({id,name:'Dermaelle '+name,brand:'Dermaelle',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/dermaelle/'+image}));

export { dermaelle };
