// Tetra Hydro — 8 products, 1 Jan 2027, from the Egyptian channel sheet (كل المنتجات - المصري), sheet2.
// Price = sheet cost x 1.25: 200->250 (Barrier Gel 50 g), 161->201.25 (each 250 ml body lotion), 145.5->181.88 (Creamy Cleanser),
// 86->107.5 (Gel Cleanser 250 ml), 87->108.75 (Daily Gel Cleanser 200 ml), 85->106.25 (Urea Cream 15% 75 g).
// Sizes are read off the packs and match his sheet.
// Categories: مرطب وكريم is Moisturizers (the barrier gel and the urea cream), عناية بالجسم is Body care (the lotions),
// غسول is Cleansers (the three cleansers).
// Images: white-background pack shots from Egyptian pharmacies and jumia. Every tube sits on a pale studio pedestal that
// flood_white leaves behind as a white blob, so all eight are cut with u2net.
const tetraHydro = [
  ['tetra-hydro-ceramide-barrier-gel-50g',"Ceramide Barrier Gel","50 g",255,'Moisturizers','tetra-hydro-ceramide-barrier-gel-50g.webp'],
  ['tetra-hydro-ceramide-body-lotion-250ml',"Ceramide Body Lotion","250 ml",206.25,'Body care','tetra-hydro-ceramide-body-lotion-250ml.webp'],
  ['tetra-hydro-ceramide-body-lotion-dark-kiss-250ml',"Ceramide Body Lotion Dark Kiss","250 ml",206.25,'Body care','tetra-hydro-ceramide-body-lotion-dark-kiss-250ml.webp'],
  ['tetra-hydro-ceramide-body-lotion-vanilla-sugar-250ml',"Ceramide Body Lotion Vanilla Sugar","250 ml",206.25,'Body care','tetra-hydro-ceramide-body-lotion-vanilla-sugar-250ml.webp'],
  ['tetra-hydro-ceramide-creamy-cleanser-250ml',"Ceramide Creamy Cleanser","250 ml",186.88,'Cleansers','tetra-hydro-ceramide-creamy-cleanser-250ml.webp'],
  ['tetra-hydro-ceramide-gel-cleanser-250ml',"Ceramide Gel Cleanser","250 ml",112.5,'Cleansers','tetra-hydro-ceramide-gel-cleanser-250ml.webp'],
  ['tetra-hydro-daily-gel-cleanser-200ml',"Daily Gel Cleanser","200 ml",113.75,'Cleansers','tetra-hydro-daily-gel-cleanser-200ml.webp'],
  ['tetra-hydro-intense-moisture-urea-cream-15-75g',"Intense Moisture Urea Cream 15%","75 g",111.25,'Moisturizers','tetra-hydro-intense-moisture-urea-cream-15-75g.webp']
].map(([id,name,size,price,category,image])=>({id,name:'Tetra Hydro '+name,brand:'Tetra Hydro',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/tetra-hydro/'+image}));

export { tetraHydro };
