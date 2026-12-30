// Africana — first 6 products, the ones whose packshot and size could both be confirmed.
// Site price = cost x 1.25: 55 -> 68.75, 105 -> 131.25, 132 -> 165, 138 -> 172.5.
// Still to come for this brand (held, not guessed): the Cheesecake lotion (the brand's own page serves a
// shea-butter jar for it), the Argan Oil hair mask and the Leave-In conditioner (their photos have a studio
// pedestal that cannot be cut cleanly), the Shea Butter jars (both pages serve the wrong image), the Hair Wax
// stick (no size stated anywhere), and the two Moroccan Bath bundles (which soap each one contains is unclear).
// Images: official packshots from the brand's own site africananpc.com, cut on transparency at 1000x1200.
const africana = [
  ['af-aloe-vera-gel',"Aloe Vera Gel For Skin","125 ml",68.75,'Body care','af-aloe-vera-gel.webp'],
  ['af-shampoo',"Rich Conditioning Shampoo with Argan Oil & Biotin","225 ml",131.25,'Hair care','af-shampoo.webp'],
  ['af-lotion-good-girl',"Smooth Good Girl Lotion","250 ml",165,'Body care','af-lotion-good-girl.webp'],
  ['af-lotion-night-moon',"Smooth Night Moon Lotion","250 ml",165,'Body care','af-lotion-night-moon.webp'],
  ['af-soap-blue-indigo',"Moroccan Bath Soap Blue Nila","300 g",172.5,'Cleansers','af-soap-blue-indigo.webp'],
  ['af-soap-olive-oil',"Moroccan Bath Soap with Olive Oil","300 g",172.5,'Cleansers','af-soap-olive-oil.webp']
].map(([id,name,size,price,category,image])=>({id,name:'Africana '+name,brand:'Africana',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/africana/'+image}));

export { africana };
