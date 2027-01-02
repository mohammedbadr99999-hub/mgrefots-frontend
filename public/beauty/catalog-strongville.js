// StrongVille — 4 products, 1 Jan 2027, from the Egyptian channel sheet (كل المنتجات - المصري), sheet2.
// Prices = sheet cost x 1.25: 126 -> 157.50, men cream 132.50 -> 165.63, tonic 125 -> 156.25.
// Sizes: hair cream 120 g, shampoo 220 ml and men cream 120 g match the sheet; the sheet left the scalp tonic blank and the
// pack reads 220 ml, so 220 ml is proven. Every retailer's "Strongville Hair Shampoo 220 ml" (jumia, azzam, shiks, feel22)
// shows the same bottle whose label reads "Hair Shampoo - Bond Builder", so the sheet's two shampoo rows (same cost, dated
// 2026-11-08 and 2026-09-14) are one product; it is published once, under the Bond Builder name.
// Categories: عناية بالشعر and فروة الرأس both map to the site's Hair care key (there is no scalp key).
const strongville = [
  ['strongville-hair-care-nourishing-cream-120g',"Hair Care Nourishing Cream","120 g",162.5,'Hair care','strongville-hair-care-nourishing-cream-120g.webp'],
  ['strongville-men-hair-care-nourishing-cream-120g',"Men Hair Care Nourishing Cream","120 g",170.63,'Hair care','strongville-men-hair-care-nourishing-cream-120g.webp'],
  ['strongville-hair-shampoo-bond-builder-220ml',"Hair Shampoo Bond Builder","220 ml",162.5,'Hair care','strongville-hair-shampoo-bond-builder-220ml.webp'],
  ['strongville-hair-tonic-spray-220ml',"Hair Tonic Spray Scalp Stimulator","220 ml",161.25,'Hair care','strongville-hair-tonic-spray-220ml.webp']
].map(([id,name,size,price,category,image])=>({id,name:'StrongVille '+name,brand:'StrongVille',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/strongville/'+image}));

export { strongville };
