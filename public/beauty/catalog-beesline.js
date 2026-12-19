// Beesline — 11 products, built 2026-12-19 from the Sho3la Egyptian workbook (Beesline.xlsx).
// Site price = supplier cost x 1.25, the same rule as the other blocks in catalog.js.
// Images: /beauty/assets/beesline/ — upload the .webp files from this folder there.
const beesline = [
  ['beesline-apitherapy-coolips-lip-care-stick-4g',"Apitherapy Coolips Lip Care Stick","4 g",181.25,'Lips','beesline-apitherapy-coolips-lip-care-stick-4g.webp'],
  ['beesline-apitherapy-instant-bright-5-in-1-cleanser-150ml',"Apitherapy Instant Bright 5-in-1 Cleanser","150 ml",429.38,'Cleansers','beesline-apitherapy-instant-bright-5-in-1-cleanser-150ml.webp'],
  ['beesline-apitherapy-instant-bright-facial-toner-200ml',"Apitherapy Instant Bright Facial Toner","200 ml",376.25,'Toners','beesline-apitherapy-instant-bright-facial-toner-200ml.webp'],
  ['beesline-apitherapy-whitening-facial-toner-200ml',"Apitherapy Whitening Facial Toner","200 ml",372.5,'Toners','beesline-apitherapy-whitening-facial-toner-200ml.webp'],
  ['beesline-apitherapy-whitening-intimate-wash-200ml',"Apitherapy Whitening Intimate Wash","200 ml",387.5,'Body care','beesline-apitherapy-whitening-intimate-wash-200ml.webp'],
  ['beesline-coco-vanilla-shower-cream',"Coco Vanilla Shower Cream","250 ml",281.25,'Body care','beesline-coco-vanilla-shower-cream.webp'],
  ['beesline-cool-ananas-shower-cream',"Cool Ananas Shower Cream","250 ml",282.5,'Body care','beesline-cool-ananas-shower-cream.webp'],
  ['beesline-fresh-pine-shower-cream',"Fresh Pine Shower Cream","250 ml",282.5,'Body care','beesline-fresh-pine-shower-cream.webp'],
  ['beesline-lavender-shower-cream',"Lavender Shower Cream","250 ml",282.5,'Body care','beesline-lavender-shower-cream.webp'],
  ['beesline-watermelon-shower-cream',"Watermelon Shower Cream","250 ml",286.25,'Body care','beesline-watermelon-shower-cream.webp'],
  ['beesline-natural-whitening-roll-on-deo-arabian-oud',"Natural Whitening Roll-On Deo Arabian Oud","50 ml",325.0,'Deodorants','beesline-natural-whitening-roll-on-deo-arabian-oud.webp'],
].map(([id,name,size,price,category,image])=>({id,name:'Beesline '+name,brand:'Beesline',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/beesline/'+image}));

export { beesline };
