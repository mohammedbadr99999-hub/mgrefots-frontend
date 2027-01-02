// Tetra Glow (Maqam Cosmetics) — 5 products, 1 Jan 2027, from the Egyptian channel sheet (كل المنتجات - المصري), sheet2.
// Price = sheet cost x 1.25. Sizes match the sheet except the Sensitive Zone foam, where the sheet's two rows
// ("Cleanser Foam Sensitive Zone 200ml" 152 on 2026-11-09 and "Sensitive Zone Whitening Foam Cleanser 200 ml" 152 on 2026-10-05)
// are the same 200 ml product at the same cost, so they are one card.
// Categories: واقي شمس -> Sun care (day cream SPF 30, sunscreen gel SPF 50+), حب الشباب والبقع -> Moisturizers for the creams
// (the site has no pigmentation key), غسول -> Cleansers for the foam.
const tetraGlow = [
  ['tetra-glow-day-cream-spf30-50g',"Day Care Face & Neck Depigmenting & Whitening Cream SPF 30","50 g",161.25,'Sun care','tetra-glow-day-cream-spf30-50g.webp'],
  ['tetra-glow-night-cream-30g',"Night Care Face & Neck Depigmenting & Whitening Cream","30 g",286.25,'Moisturizers','tetra-glow-night-cream-30g.webp'],
  ['tetra-glow-sensitive-zone-cream-50g',"Sensitive Zone Whitening Cream","50 g",261.25,'Moisturizers','tetra-glow-sensitive-zone-cream-50g.webp'],
  ['tetra-glow-sensitive-zone-foam-200ml',"Sensitive Zone Depigmenting & Whitening Foam Cleanser","200 ml",195,'Cleansers','tetra-glow-sensitive-zone-foam-200ml.webp'],
  ['tetra-glow-sunscreen-gel-spf50-50g',"Sunscreen Gel Tranexamic Acid SPF 50+","50 g",373.75,'Sun care','tetra-glow-sunscreen-gel-spf50-50g.webp']
].map(([id,name,size,price,category,image])=>({id,name:'Tetra Glow '+name,brand:'Tetra Glow',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/tetra-glow/'+image}));

export { tetraGlow };
