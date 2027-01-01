// L'Oréal Professionnel — 8 products, 1 Jan 2027, from the imported channel sheet (كل المنتجات - المستورد), sheet2.
// Price = sheet cost x 1.25: 1260->1575 (Absolut Repair 10-in-1 oil 90 ml), 1110->1387.5 (Absolut Repair shampoo 500 ml),
// 810->1012.5 (Liss Unlimited 300 ml), 1420->1775 (Metal Detox oil 50 ml), 1500->1875 (Metal Detox mask 250 ml),
// 1120->1400 (Metal Detox shampoo 300 ml), 820->1025 (Silver shampoo 300 ml), 810->1012.5 (Vitamino Color shampoo 300 ml).
// Sizes are read off the packs and match his sheet.
// Categories: the sheet's أخرى for the two oils is Hair care (they are leave-in hair oils), عناية بالشعر is Hair care,
// ماسكات for the Metal Detox mask is Masks.
// Images: brand/lorealpartnershop and retailer pack shots, 1500-2000 px. The white bottles on off-white studio backgrounds
// need u2net; the rest cut clean with flood_white.
const lorealProfessionnel = [
  ['loreal-professionnel-absolut-repair-10-in-1-oil-90ml',"Serie Expert Absolut Repair 10-in-1 Professional Oil","90 ml",1575,'Hair care','loreal-professionnel-absolut-repair-10-in-1-oil-90ml.webp'],
  ['loreal-professionnel-absolut-repair-shampoo-500ml',"Serie Expert Absolut Repair Shampoo","500 ml",1387.5,'Hair care','loreal-professionnel-absolut-repair-shampoo-500ml.webp'],
  ['loreal-professionnel-liss-unlimited-shampoo-300ml',"Serie Expert Liss Unlimited Shampoo","300 ml",1012.5,'Hair care','loreal-professionnel-liss-unlimited-shampoo-300ml.webp'],
  ['loreal-professionnel-metal-detox-oil-50ml',"Serie Expert Metal Detox Professional Concentrated Oil","50 ml",1775,'Hair care','loreal-professionnel-metal-detox-oil-50ml.webp'],
  ['loreal-professionnel-metal-detox-mask-250ml',"Serie Expert Metal Detox Professional Mask","250 ml",1875,'Masks','loreal-professionnel-metal-detox-mask-250ml.webp'],
  ['loreal-professionnel-metal-detox-shampoo-300ml',"Serie Expert Metal Detox Professional Shampoo","300 ml",1400,'Hair care','loreal-professionnel-metal-detox-shampoo-300ml.webp'],
  ['loreal-professionnel-silver-shampoo-300ml',"Serie Expert Silver Shampoo","300 ml",1025,'Hair care','loreal-professionnel-silver-shampoo-300ml.webp'],
  ['loreal-professionnel-vitamino-color-shampoo-300ml',"Serie Expert Vitamino Color Shampoo","300 ml",1012.5,'Hair care','loreal-professionnel-vitamino-color-shampoo-300ml.webp']
].map(([id,name,size,price,category,image])=>({id,name:"L'Oréal Professionnel "+name,brand:"L'Oréal Professionnel",brandGroup:'Imported',size,price,category,image:'/beauty/assets/loreal-professionnel/'+image}));

export { lorealProfessionnel };
