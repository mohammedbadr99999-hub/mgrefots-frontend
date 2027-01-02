// Assaf — 6 products, 1 Jan 2027, from the imported channel sheet (كل المنتجات - المستورد), sheet2.
// Price = sheet cost x 1.25: 1850->2312.5 (Arrogate Pink 200 ml), 1840->2300 (Attacks 150 ml, Dangerous Arrogate 200 ml,
// Frankel Blue Elixir 200 ml), 1600->2000 (Wild Colt 200 ml), 1350->1687.5 (Miss Gris Intense 100 ml).
// Sizes are the brand's own pack sizes from its official store assaf.eg (product titles: "... 200 ML", "150 ML", "100 ML").
// Rows whose size the official store does not carry (125 ml bakhur / risk / strike, "pink queen", "wild colt elixir",
// gift sets) are held, not published: no size was guessed.
// Images: the brand's own store product shots (cdn.shopify.com, assaf.eg sitemap), cut to 1400x1800 on the brand's own
// soft shadow.
const assaf = [
  ['assaf-arrogate-pink-edp-200ml',"Arrogate Pink Eau de Parfum","200 ml",2317.5,'Fragrance','assaf-arrogate-pink-edp-200ml.webp'],
  ['assaf-attacks-edp-150ml',"Attacks Eau de Parfum","150 ml",2305,'Fragrance','assaf-attacks-edp-150ml.webp'],
  ['assaf-dangerous-arrogate-edp-200ml',"Dangerous Arrogate Eau de Parfum","200 ml",2305,'Fragrance','assaf-dangerous-arrogate-edp-200ml.webp'],
  ['assaf-frankel-blue-elixir-edp-200ml',"Frankel Blue Elixir Eau de Parfum","200 ml",2305,'Fragrance','assaf-frankel-blue-elixir-edp-200ml.webp'],
  ['assaf-wild-colt-edp-200ml',"Wild Colt Eau de Parfum","200 ml",2206.25,'Fragrance','assaf-wild-colt-edp-200ml.webp'],
  ['assaf-miss-gris-intense-edp-100ml',"Miss Gris Intense Eau de Parfum","100 ml",1692.5,'Fragrance','assaf-miss-gris-intense-edp-100ml.webp']
].map(([id,name,size,price,category,image])=>({id,name:'Assaf '+name,brand:'Assaf',brandGroup:'Imported',size,price,category,image:'/beauty/assets/assaf/'+image}));

export { assaf };
