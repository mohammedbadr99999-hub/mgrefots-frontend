// MOIST-1 — 10 products, every row in his Egyptian channel sheet.
// Site price = cost x 1.25: 202->252.5, 168->210, 111->138.75, 148->185, 122.5->153.13, 81->101.25,
// 168->210, 151.5->189.38, 220->275, 129.5->161.88.
// The sheet gives no size for the Milky Cleanser; the retailer listing sells it as 200 ml and the pack prints 200 ml,
// so the card shows 200 ml (price unchanged, it comes from his cost).
// 1 Jan fix: the Centella Serum and Hand Cream cuts left pale background slabs on the pink card; both re-cut with u2net.
// Images: retailer studio shots on white. The two white tubes (Cica Cream, Moisturizing Cream) carry a baked soft
// shadow so the edge reads on the pale card. Category from the sheet: عناية بالجسم -> Body care, سيروم وأمبول -> Serums,
// مرطب وكريم -> Moisturizers, غسول -> Cleansers, اليدين والقدمين (hand cream) -> Body care.
const moist1 = [
  ['m1-body-milk-300',"Body Milk","300 ml",252.5,'Body care','m1-body-milk-300.webp'],
  ['m1-centella-serum-30',"Centella Serum Face & Neck","30 ml",210,'Serums','m1-centella-serum-30-v2.webp'],
  ['m1-cica-cream-50',"Cica Cream","50 g",138.75,'Moisturizers','m1-cica-cream-50.webp'],
  ['m1-cream-gel-100',"Cream Gel","100 g",185,'Moisturizers','m1-cream-gel-100.webp'],
  ['m1-cream-urea-100',"Cream With Urea","100 g",153.13,'Moisturizers','m1-cream-urea-100.webp'],
  ['m1-hand-cream-60',"Hand Cream","60 g",101.25,'Body care','m1-hand-cream-60-v2.webp'],
  ['m1-hyaluronic-serum-30',"Hyaluronic Acid Serum Face & Neck","30 ml",210,'Serums','m1-hyaluronic-serum-30.webp'],
  ['m1-hydrating-foam-150',"Hydrating Foam Cleanser","150 ml",189.38,'Cleansers','m1-hydrating-foam-150.webp'],
  ['m1-milky-cleanser-200',"Milky Cleanser","200 ml",275,'Cleansers','m1-milky-cleanser-200.webp'],
  ['m1-moisturizing-cream-100',"Moisturizing Cream","100 g",161.88,'Moisturizers','m1-moisturizing-cream-100.webp']
].map(([id,name,size,price,category,image])=>({id,name:'MOIST-1 '+name,brand:'MOIST-1',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/moist-1/'+image}));

export { moist1 };
