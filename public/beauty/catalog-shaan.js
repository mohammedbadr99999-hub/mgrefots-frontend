// Shaan (Parkville Pharmaceuticals) - 21 products, built 2026-12-18 from the Shaan.xlsx workbook
// (42 rows, newest dated row per exact product; the rest are repeats, older Arabic rows and
// three rows that do not belong to Shaan - see the workbook notes sheet).
// Site price = supplier cost x 1.25. Images: official packshots from the brand store eparkville.com,
// cut to a 700x900 transparent canvas, at /beauty/assets/shaan/.
const shaan = [
  ['shaan-body-cream-pentavitin-hydration-470g',"Body Cream Pentavitin Hydration 3X Ceramides","470 g",361.25,'Body care','shaan-body-cream-pentavitin-hydration-470g.webp'],
  ['shaan-body-milk-deep-hydration-300ml',"Body Milk Deep Hydration","300 ml",195.63,'Body care','shaan-body-milk-deep-hydration-300ml.webp'],
  ['shaan-body-milk-tulip-rose-300ml',"Body Milk Tulip Rose","300 ml",212.5,'Body care','shaan-body-milk-tulip-rose-300ml.webp'],
  ['shaan-body-milk-vanilla-coconut-300ml',"Body Milk Vanilla Coconut","300 ml",212.5,'Body care','shaan-body-milk-vanilla-coconut-300ml.webp'],
  ['shaan-tulip-rose-hydrating-body-wash-480ml',"Tulip Rose Hydrating Body Wash","480 ml",218.75,'Body care','shaan-tulip-rose-hydrating-body-wash-480ml.webp'],
  ['shaan-cica-a-plus-cream-40g',"Cica A+ Cream Double Repair Moisturizer","40 g",216.25,'Moisturizers','shaan-cica-a-plus-cream-40g.webp'],
  ['shaan-cica-cream-60g',"Cica Cream Double Repair Moisturizer","60 g",176.25,'Moisturizers','shaan-cica-cream-60g.webp'],
  ['shaan-antioxidant-facial-cleanser-250ml',"Antioxidant Facial Cleanser +5% Moisturizing Agents","250 ml",153.75,'Cleansers','shaan-antioxidant-facial-cleanser-250ml.webp'],
  ['shaan-hand-cream-60g',"Hand Cream Hand Rejuvenation","60 g",91.25,'Body care','shaan-hand-cream-60g.webp'],
  ['shaan-hydrating-roll-on-tulip-rose-60ml',"Hydrating Roll-On 3X Ceramides Tulip Rose","60 ml",212.5,'Deodorants','shaan-hydrating-roll-on-tulip-rose-60ml.webp'],
  ['shaan-hydrating-roll-on-fragrance-free-60ml',"Hydrating Roll-On 3X Ceramides Fragrance Free","60 ml",212.5,'Deodorants','shaan-hydrating-roll-on-fragrance-free-60ml.webp'],
  ['shaan-intimate-feminine-cleanser-250ml',"Intimate Feminine Cleanser pH-Balanced","250 ml",143.75,'Cleansers','shaan-intimate-feminine-cleanser-250ml.webp'],
  ['shaan-lip-balm-cherry-spf30-5g',"Nourishing Lip Balm Cherry SPF 30+","5 g",86.25,'Lip care','shaan-lip-balm-cherry-spf30-5g.webp'],
  ['shaan-lip-balm-spf30-5g',"Nourishing Lip Balm SPF 30+","5 g",85.0,'Lip care','shaan-lip-balm-spf30-5g.webp'],
  ['shaan-lip-balm-strawberry-spf30-5g',"Nourishing Lip Balm Strawberry SPF 30+","5 g",85.0,'Lip care','shaan-lip-balm-strawberry-spf30-5g.webp'],
  ['shaan-oily-matte-cream-gel-60g',"Oily Matte Pentavitin Hydration 3X Ceramides Cream-Gel","60 g",194.38,'Moisturizers','shaan-oily-matte-cream-gel-60g.webp'],
  ['shaan-rejuvenation-cream-120g',"Rejuvenation Cream Pro-Vitamin B5","120 g",143.75,'Moisturizers','shaan-rejuvenation-cream-120g.webp'],
  ['shaan-soothing-gel-60g',"Soothing Gel","60 g",107.5,'Moisturizers','shaan-soothing-gel-60g.webp'],
  ['shaan-soothing-gel-120g',"Soothing Gel","120 g",163.13,'Moisturizers','shaan-soothing-gel-120g.webp'],
  ['shaan-urea-10-body-cream-200g',"Urea 10 Pentavitin Hydration 3X Ceramides Body Cream","200 g",241.25,'Body care','shaan-urea-10-body-cream-200g.webp'],
  ['shaan-nail-care-biotin-5-oils-4ml',"Nail Care Biotin & 5 Natural Oils","4 ml",143.75,'Nail care','shaan-nail-care-biotin-5-oils-4ml.webp'],
].map(([id,name,size,price,category,image])=>({id,name:'Shaan '+name,brand:'Shaan',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/shaan/'+image}));

export { shaan };
