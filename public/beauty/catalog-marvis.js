// Marvis — 10 products, all imported. Built 2026-12-19 from the Sho3la imported channel and the imported workbook (كل المنتجات - المستورد).
// Site price = supplier cost x 1.25 (380 -> 475, 320 -> 400, 410 -> 513).
// Count check: the channel lists the same ten; the Egyptian channel returns no posts for marvis in either script.
// Parked: the "three flavours" row is a bundle, and the bare "Marvis | Marvis" row names no product.
// Images: /beauty/assets/marvis/ — transparent 700x900 single-tube shots; the Garden Collection tubes are cut out of the brand's own art.
const marvis = [
  ['marvis-whitening-mint-85ml',"Whitening Mint Toothpaste","85 ml",475,'Oral care','marvis-whitening-mint-85ml.png'],
  ['marvis-aquatic-mint-85ml',"Aquatic Mint Toothpaste","85 ml",475,'Oral care','marvis-aquatic-mint-85ml.png'],
  ['marvis-cinnamon-mint-85ml',"Cinnamon Mint Toothpaste","85 ml",475,'Oral care','marvis-cinnamon-mint-85ml.png'],
  ['marvis-smokers-whitening-mint-85ml',"Smokers Whitening Mint Toothpaste","85 ml",475,'Oral care','marvis-smokers-whitening-mint-85ml.png'],
  ['marvis-jasmin-mint-85ml',"Jasmin Mint Toothpaste","85 ml",475,'Oral care','marvis-jasmin-mint-85ml.png'],
  ['marvis-classic-strong-mint-85ml',"Classic Strong Mint Toothpaste","85 ml",475,'Oral care','marvis-classic-strong-mint-85ml.png'],
  ['marvis-amarelli-licorice-25ml',"Amarelli Licorice Toothpaste","25 ml",400,'Oral care','marvis-amarelli-licorice-25ml.png'],
  ['marvis-garden-collection-kissing-rose-75ml',"Garden Collection Kissing Rose","75 ml",513,'Oral care','marvis-garden-collection-kissing-rose-75ml.png'],
  ['marvis-garden-collection-dreamy-osmanthus-75ml',"Garden Collection Dreamy Osmanthus","75 ml",513,'Oral care','marvis-garden-collection-dreamy-osmanthus-75ml.png'],
  ['marvis-garden-collection-sinuous-lily-75ml',"Garden Collection Sinuous Lily","75 ml",513,'Oral care','marvis-garden-collection-sinuous-lily-75ml.png'],
].map(([id,name,size,price,category,image])=>({id,name:'Marvis '+name,brand:'Marvis',brandGroup:'Imported',size,price,category,image:'/beauty/assets/marvis/'+image}));

export { marvis };
