// Telofill — 6 products, 1 Jan 2027, from the Egyptian channel sheet (كل المنتجات - المصري), sheet2.
// Price = sheet cost x 1.25: 274->342.50 (Anti-Blemish Serum 30 ml), 213->266.25 (Biphasic Micellar Water 250 ml),
// 131->163.75 (Body Milk Salted Caramel Drizzle 300 ml), 134->167.50 (Cica Cream 50 g),
// 175.5->219.38 (Clarifying Gel Cleanser 200 ml), 201->251.25 (Ultra-Light Facial Moisturizing Gel 50 g).
// Held: the sheet's "Telofill Body Lotion - 250ml" row (144.76). The brand's matching 250 ml SKU is sold as
// "Candy Lush Body Lotion", a named variant, and the sheet row carries no variant, so it is not published under a guessed name.
// Categories: سيروم وأمبول -> Serums, غسول -> Cleansers, عناية بالجسم -> Body care, مرطب وكريم -> Moisturizers.
// Images: the brand's own pack shots (telofill.com). They are 660x900 studio shots with a hard drop shadow; the micellar
// water's shadow was cropped out and the rest cut with u2net.
const telofill = [
  ['telofill-anti-blemish-serum-30ml',"Anti-Blemish Serum","30 ml",347.5,'Serums','telofill-anti-blemish-serum-30ml.webp'],
  ['telofill-biphasic-micellar-water-250ml',"Biphasic Micellar Water","250 ml",271.25,'Cleansers','telofill-biphasic-micellar-250ml.webp'],
  ['telofill-body-milk-salted-caramel-300ml',"Body Milk Salted Caramel Drizzle","300 ml",168.75,'Body care','telofill-body-milk-caramel-300ml.webp'],
  ['telofill-cica-cream-50g',"Cica Cream","50 g",172.5,'Moisturizers','telofill-cica-cream-50g.webp'],
  ['telofill-clarifying-gel-cleanser-200ml',"Clarifying Gel Cleanser","200 ml",224.38,'Cleansers','telofill-clarifying-cleanser-200ml.webp'],
  ['telofill-ultra-light-moisturizing-gel-50g',"Ultra-Light Facial Moisturizing Gel","50 g",256.25,'Moisturizers','telofill-ultra-light-gel-50g.webp']
].map(([id,name,size,price,category,image])=>({id,name:'Telofill '+name,brand:'Telofill',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/telofill/'+image}));

export { telofill };
