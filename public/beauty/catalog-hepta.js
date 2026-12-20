// Hepta — 3 products, built 2026-12-20 from the Sho3la Egyptian workbook (كل المنتجات - المصري), rows 452-459.
// Site price = supplier cost x 1.25. The workbook's eight rows are five products after merging repeats.
// Two of the five are held back: Carbamide Twenty 20% and Panthenol Pink exist only as the brand's own render
// (the same image on the brand store and every pharmacy/noon listing), with no real photograph of the tube.
// Images: /beauty/assets/hepta/ — 1400x1800 transparent webp cut from single-pack photographs.
const hepta = [
  ['hepta-carbamide-10-urea-cream-50g',"Carbamide 10% Urea Cream","50 g",67.5,'Moisturizers','hepta-carbamide-10-urea-cream-50g.webp'],
  ['hepta-panthenol-max-cream-50g',"Panthenol Max Cream","50 g",91.25,'Moisturizers','hepta-panthenol-max-cream-50g.webp'],
  ['hepta-panthenol-plus-carbamide-cream-50g',"Panthenol Plus Carbamide 2-in-1 Cream","50 g",90,'Moisturizers','hepta-panthenol-plus-carbamide-cream-50g.webp'],
  ['hepta-carbamide-twenty-20-urea-cream-50g',"Carbamide Twenty 20% Urea Cream","50 g",90,'Moisturizers','hepta-carbamide-twenty-20-urea-cream-50g.webp'],
  ['hepta-panthenol-pink-cream-50g',"Panthenol Pink Cream","50 g",106.25,'Moisturizers','hepta-panthenol-pink-cream-50g.webp'],
].map(([id,name,size,price,category,image])=>({id,name:'Hepta '+name,brand:'Hepta',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/hepta/'+image}));

export { hepta };
