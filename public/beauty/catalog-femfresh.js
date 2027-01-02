// Femfresh — 8 products, 1 Jan 2027, from the imported channel sheet (كل المنتجات - المستورد), sheet2.
// The sheet repeats the same wash twice, once with the size and once without (Active Wash 250 ml at 250 vs Active Wash at 285,
// Pure & Fresh 250 ml at 250 vs Pure & Fresh Daily at 285): one card per real product, using the row that carries the size.
// Price = sheet cost x 1.25: 250->312.5 (0% Sensitive, Active Wash, Pure & Fresh, Daily Deodorant), 230->287.5 (Daily Wash),
// 285->356.25 (Soothing Wash, Active Deodorant Spray).
// Sizes: the sheet gives 250 ml for three washes and 125 ml for the Active deodorant; the three rows without a size are proven
// 250 ml (Daily Wash with Aloe Vera & Calendula) and 250 ml (Soothing Wash) and 125 ml (Daily Deodorant) from retailer listings.
// Categories: the sheet's غسول is Cleansers, عناية بالجسم for the deodorants is Deodorants.
// 2 Jan 2027: Rebalancing Powder 200 g added (cost 380 -> 475, Body care), packshot from kpharmacy.ie cut to transparent.
// Images: white-background pack shots from UK/Egyptian retailers; the pale bottles need u2net (flood_white eats the white caps).
const femfresh = [
  ['femfresh-0-sensitive-wash-250ml',"0% Sensitive Intimate Wash","250 ml",317.5,'Cleansers','femfresh-0-sensitive-wash-250ml.webp'],
  ['femfresh-active-wash-250ml',"Active Intimate Wash","250 ml",317.5,'Cleansers','femfresh-active-wash-250ml.webp'],
  ['femfresh-pure-fresh-wash-250ml',"Pure & Fresh Gentle Intimate Wash","250 ml",317.5,'Cleansers','femfresh-pure-fresh-wash-250ml.webp'],
  ['femfresh-daily-wash-250ml',"Daily Intimate Wash with Aloe Vera & Calendula","250 ml",292.5,'Cleansers','femfresh-daily-wash-250ml.webp'],
  ['femfresh-soothing-wash-250ml',"Soothing Intimate Wash","250 ml",361.25,'Cleansers','femfresh-soothing-wash-250ml.webp'],
  ['femfresh-active-deodorant-spray-125ml',"Active Deodorant Spray","125 ml",361.25,'Deodorants','femfresh-active-deodorant-spray-125ml.webp'],
  ['femfresh-rebalancing-powder-200g',"Rebalancing Powder","200 g",475,'Body care','femfresh-rebalancing-powder-200g.webp'],
  ['femfresh-daily-deodorant-125ml',"Daily Intimate Deodorant","125 ml",317.5,'Deodorants','femfresh-daily-deodorant-125ml.webp']
].map(([id,name,size,price,category,image])=>({id,name:'Femfresh '+name,brand:'Femfresh',brandGroup:'Imported',size,price,category,image:'/beauty/assets/femfresh/'+image}));

export { femfresh };
