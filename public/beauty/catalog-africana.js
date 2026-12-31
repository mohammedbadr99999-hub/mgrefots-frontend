// Africana — 12 products, built 2026-12-31 from the Egyptian channel workbook (كل المنتجات - المصري, sheet المنتجات).
// Site price = supplier cost x 1.25: 55 -> 68.75, 105 -> 131.25, 113 -> 141.25, 120 -> 150, 132 -> 165,
// 138 -> 172.5, 159 -> 198.75, 200 -> 250.
// 31 Dec: brand completed from 6 to 12. The six earlier rows keep their ids and names; their packshots are
//   replaced with 1400x1800 cuts (-v2) from the same retail studio shots the rest of the catalogue uses.
//   Added: Cheesecake lotion, both Shea Butter jars, the Argan Oil hair mask, the Leave-In conditioner and the
//   Hair Wax (the sheet gives no size for the wax, so the size field stays empty).
// 31 Dec (second pass): the Leave-In and the Hair Mask are white tubes that vanished on the pale card, so they
//   are recut with u2net and given a soft baked drop shadow (-v3) so the tube edge reads.
// Not published: the two Moroccan Bath bundle rows (soap + loofah) — no packshot of the bundle exists on any
//   channel, only the loose soap, and the sheet does not say which soap each bundle contains.
// Images: /beauty/assets/africana/ — 1400x1800 transparent webp.
const africana = [
  ['af-aloe-vera-gel',"Aloe Vera Gel For Skin","125 ml",68.75,'Body care','af-aloe-vera-gel-v2.webp'],
  ['af-shampoo',"Rich Conditioning Shampoo with Argan Oil & Biotin","225 ml",131.25,'Hair care','af-shampoo-v2.webp'],
  ['af-lotion-good-girl',"Smooth Good Girl Lotion","250 ml",165,'Body care','af-lotion-good-girl-v2.webp'],
  ['af-lotion-night-moon',"Smooth Night Moon Lotion","250 ml",165,'Body care','af-lotion-night-moon-v2.webp'],
  ['af-lotion-cheesecake',"Smooth Cheesecake Lotion","250 ml",165,'Body care','af-lotion-cheesecake.webp'],
  ['af-soap-blue-indigo',"Moroccan Bath Soap Blue Nila","300 g",172.5,'Cleansers','af-soap-blue-indigo-v2.webp'],
  ['af-soap-olive-oil',"Moroccan Bath Soap with Olive Oil","300 g",172.5,'Cleansers','af-soap-olive-oil-v2.webp'],
  ['af-shea-butter-ivory',"Shea Butter Ivory Unrefined 100%","75 g",150,'Body care','af-shea-ivory-75g.webp'],
  ['af-shea-butter-yellow',"Shea Butter Yellow Unrefined 100%","75 g",150,'Body care','af-shea-yellow-75g.webp'],
  ['af-hair-mask-argan',"Argan Oil Hair Mask Shea Butter & Biotin","225 ml",250,'Hair care','af-hair-mask-225ml-v3.webp'],
  ['af-leave-in-conditioner',"Nourishing Leave-In Conditioner Shea Butter & Argan Oil","225 ml",141.25,'Hair care','af-leave-in-225ml-v3.webp'],
  ['af-hair-wax-styling',"Hair Wax Styling 24h Strong Hold","",198.75,'Hair care','af-hair-wax.webp'],
].map(([id,name,size,price,category,image])=>({id,name:'Africana '+name,brand:'Africana',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/africana/'+image}));

export { africana };
