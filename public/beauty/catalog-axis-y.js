// AXIS-Y — 6 products, built 2026-12-19 from the Sho3la imported workbook (كل المنتجات - المستورد, AXIS-Y.xlsx).
// Site price = supplier cost x 1.25. Newest dated row wins; EN/AR duplicate rows collapse to one product.
// Sizes: workbook exact for 5; Spot The Difference has none in the workbook or the supplier post, so 15 ml comes from the pack label on the brand's own pack shot.
// Images: /beauty/assets/axis-y/ — transparent 700x900 pack shots from the brand's official store (axis-y.com).
const axisY = [
  ['axis-y-dark-spot-correcting-glow-serum-50ml',"Dark Spot Correcting Glow Serum","50 ml",775,'Serums','axis-y-dark-spot-correcting-glow-serum-50ml.png'],
  ['axis-y-dark-spot-correcting-glow-toner-125ml',"Dark Spot Correcting Glow Toner","125 ml",1162.5,'Toners','axis-y-dark-spot-correcting-glow-toner-125ml.png'],
  ['axis-y-triple-pdrn-gel-toner-270ml',"Triple PDRN Gel Toner","270 ml",1025,'Toners','axis-y-triple-pdrn-gel-toner-270ml.png'],
  ['axis-y-txa-2-5-intensive-brightening-cream-50ml',"TXA 2.5% Intensive Brightening Cream","50 ml",912.5,'Moisturizers','axis-y-txa-2-5-intensive-brightening-cream-50ml.png'],
  ['axis-y-vegan-collagen-eye-serum-10ml',"Vegan Collagen Eye Serum","10 ml",825,'Eye care','axis-y-vegan-collagen-eye-serum-10ml.png'],
  ['axis-y-spot-the-difference-blemish-treatment-15ml',"Spot The Difference Blemish Treatment","15 ml",656.25,'Serums','axis-y-spot-the-difference-blemish-treatment-15ml.png'],
].map(([id,name,size,price,category,image])=>({id,name:'AXIS-Y '+name,brand:'AXIS-Y',brandGroup:'Imported',size,price,category,image:'/beauty/assets/axis-y/'+image}));

export { axisY };
