// Enchanteur — 1 product, 1 Jan 2027, from the Egyptian channel sheet (كل المنتجات - المصري), sheet2.
// Price = sheet cost x 1.25: 210 -> 262.50 (Charming Perfumed Talc 125 g).
// Held (5 rows): the Satin Smooth Perfumed Lotions (Alluring, Charming, Enticing, Romantic) carry no size in the sheet,
// and each appears twice on the same date at 129 and 216, so the size-to-price mapping cannot be read from the channel.
// Categories: the sheet's عطور for the talc is Body care (perfumed talcum powder).
// Image: the brand's own pack shot (enchanteur.com.my), cut from white and composed at 94% fill.
const enchanteur = [
  ['enchanteur-charming-talc-125g',"Charming Perfumed Talc","125 g",262.5,'Body care','enchanteur-charming-talc-125g.webp']
].map(([id,name,size,price,category,image])=>({id,name:'Enchanteur '+name,brand:'Enchanteur',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/enchanteur/'+image}));

export { enchanteur };
