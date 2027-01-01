// Leylak — 11 products from his Egyptian channel sheet.
// Site price = cost x 1.25: 287.5->359.38, 209->261.25, 241.5->301.88, 286->357.5, 286->357.5, 242->302.5,
// 161->201.25, 242->302.5, 293.5->366.88, 190.5->238.13, 220->275.
// Two sheet rows had no size: the Cleansing Gel sells as 200 ml and the Whitening Deodorant as a 50 ml roll-on,
// both printed on the pack, so those sizes are on the card (prices are his costs either way).
// Held: Hyaluronic Acid Hydrating Serum 30 ml — no such product exists in the brand's line; the hyaluronic serum on sale
// is the Hyalu Vitamin C 10% one already listed here.
// Images: retailer studio shots on white, u2net cut, baked soft shadow. Leylak ships Body Milk and Moisturizing Gel 50 ml
// in printed cartons, so those two cards show the carton the customer actually receives.
const leylak = [
  ['ly-body-milk-200',"Body Milk","200 ml",359.38,'Body care','ly-body-milk-200.webp'],
  ['ly-cleansing-gel-200',"Cleansing Gel Oily Skin","200 ml",261.25,'Cleansers','ly-cleansing-gel-200.webp'],
  ['ly-eye-contour-15',"Eye Contour Gel","15 ml",301.88,'Moisturizers','ly-eye-contour-15.webp'],
  ['ly-hyalu-cica-serum-30',"Hyalu Cica Serum","30 ml",357.5,'Serums','ly-hyalu-cica-serum-30.webp'],
  ['ly-hyalu-vitc-serum-30',"Hyalu Vitamin C 10% Serum","30 ml",357.5,'Serums','ly-hyalu-vitc-serum-30.webp'],
  ['ly-moisturizing-gel-100',"Moisturizing Gel","100 ml",302.5,'Moisturizers','ly-moisturizing-gel-100.webp'],
  ['ly-moisturizing-gel-50',"Moisturizing Gel","50 ml",201.25,'Moisturizers','ly-moisturizing-gel-50.webp'],
  ['ly-spf50-aqua-fluid-50',"SPF 50+ Aqua Invisible Fluid","50 ml",302.5,'Sun care','ly-spf50-aqua-fluid-50.webp'],
  ['ly-urea-cream-20-200',"Urea Cream 20%","200 ml",366.88,'Moisturizers','ly-urea-cream-20-200.webp'],
  ['ly-whitening-deo-50',"Whitening Deodorant Roll-On","50 ml",238.13,'Deodorants','ly-whitening-deo-50.webp'],
  ['ly-whitening-emulsion-50',"Whitening Emulsion","50 ml",275,'Moisturizers','ly-whitening-emulsion-50.webp']
].map(([id,name,size,price,category,image])=>({id,name:'Leylak '+name,brand:'Leylak',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/leylak/'+image}));

export { leylak };
