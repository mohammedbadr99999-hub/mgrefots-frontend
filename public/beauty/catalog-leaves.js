// Leaves — 8 products, 1 Jan 2027, from the Egyptian channel sheet (كل المنتجات - المصري), sheet2.
// Price = sheet cost x 1.25: 340->425 (hair spray 100 ml), 197.5->246.88 (shampoo & conditioner 200 ml),
// 101.5->126.88 (after sun 100 ml), 160->200 (hydro gel sunscreen 50 ml), 153->191.25 (body wash 300 ml),
// 119->148.75 (creamy gel 75 ml), 250->312.5 (hair cream 200 ml), 205.5->256.88 (hair mask 200 ml).
// Sizes are read off the packs (100 ml / 200 ml / 50 ml / 300 ml / 75 ml) — they match his sheet.
// Categories: the sheet's فروة الرأس is Hair care, واقي شمس is Sun care, غسول for the body wash is Body care,
// مرطب وكريم for the creamy gel is Moisturizers.
// Held: Whitening Micellar Water 5x1 — his row has no size, so it is not published.
// Images: white-background pack shots (noon / jumia native / tdawi), cut to 1400x1800. The brand's own store only has
// lifestyle scenes (beach, log slice), which do not match the site's clean cards.
const leaves = [
  ['leaves-anti-hair-loss-hair-spray-100ml',"Anti Hair Loss Hair Spray","100 ml",430,'Hair care','leaves-anti-hair-loss-hair-spray-100ml.webp'],
  ['leaves-anti-hair-loss-shampoo-conditioner-200ml',"Anti Hair Loss Shampoo & Conditioner","200 ml",251.88,'Hair care','leaves-anti-hair-loss-shampoo-conditioner-200ml.webp'],
  ['leaves-cooling-hydrating-after-sun-cream-100ml',"Cooling & Hydrating After Sun Cream","100 ml",131.88,'Sun care','leaves-cooling-hydrating-after-sun-cream-100ml.webp'],
  ['leaves-hydro-gel-sunscreen-spf50-50ml',"Hydro Gel Sunscreen SPF 50+","50 ml",205,'Sun care','leaves-hydro-gel-sunscreen-spf50-50ml.webp'],
  ['leaves-instant-hydrating-body-wash-300ml',"Instant Hydrating Body Wash","300 ml",196.25,'Body care','leaves-instant-hydrating-body-wash-300ml.webp'],
  ['leaves-instant-hydrating-creamy-gel-75ml',"Instant Hydrating Creamy Gel","75 ml",153.75,'Moisturizers','leaves-instant-hydrating-creamy-gel-75ml.webp'],
  ['leaves-nourishing-hair-cream-200ml',"Nourishing Hair Cream Anti Hair Loss","200 ml",317.5,'Hair care','leaves-nourishing-hair-cream-200ml.webp'],
  ['leaves-repairing-hair-mask-200ml',"Repairing Hair Mask Anti Hair Loss","200 ml",261.88,'Hair care','leaves-repairing-hair-mask-200ml.webp']
].map(([id,name,size,price,category,image])=>({id,name:'Leaves '+name,brand:'Leaves',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/leaves/'+image}));

export { leaves };
