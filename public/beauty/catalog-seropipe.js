// Seropipe — 5 products, 1 Jan 2027, from the Egyptian channel sheet (كل المنتجات - المصري), sheet2. Sizes all present in the sheet.
// Price = sheet cost x 1.25.
// Categories: سيروم وأمبول -> Eye care for the lash serum; عناية بالشعر -> Hair care for mask, spray, dropper;
// واقي شمس -> Sun care for the Leave-In Conditioner SPF 30+.
// Held: the plain "Leave-In Conditioner 200 ml" row (237 -> 296.25). The only leave-in pack shot found is labelled "SPF 30+",
// so it belongs to the SPF row; the plain one is not published with the wrong pack.
const seropipe = [
  ['seropipe-extreme-lash-serum-10ml',"Extreme Lashes Serum","10 ml",256.25,'Eye care','seropipe-extreme-lash-serum-10ml.webp'],
  ['seropipe-hair-dropper-7x10ml',"Hair Dropper (7 vials)","7 x 10 ml",445,'Hair care','seropipe-hair-dropper-7x10ml.webp'],
  ['seropipe-hair-mask-225g',"Hair Mask","225 g",275,'Hair care','seropipe-hair-mask-225g.webp'],
  ['seropipe-hair-spray-200ml',"Hair Spray","200 ml",276.25,'Hair care','seropipe-hair-spray-200ml.webp'],
  ['seropipe-leave-in-conditioner-spf30-200ml',"Leave-In Conditioner SPF 30+","200 ml",292.56,'Sun care','seropipe-leave-in-conditioner-spf30-200ml.webp']
].map(([id,name,size,price,category,image])=>({id,name:'Seropipe '+name,brand:'Seropipe',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/seropipe/'+image}));

export { seropipe };
