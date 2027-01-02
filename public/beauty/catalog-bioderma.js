// Bioderma — 8 products, built 2026-12-19 from the Sho3la imported workbook (كل المنتجات - المستورد).
// Site price = supplier cost x 1.25. Newest dated row wins; packaging duplicates (tube/pump) collapse to one product.
// Images: /beauty/assets/bioderma/ — transparent 700x900 pack shots, official Bioderma pack shots and Nice One product images.
const bioderma = [
  ['bioderma-atoderm-creme-ultra-200ml',"Atoderm Crème Ultra Nourishing Cream","200 ml",792.5,'Moisturizers','bioderma-atoderm-creme-ultra-200ml.png'],
  ['bioderma-pigmentbio-foaming-cream-200ml',"Pigmentbio Foaming Cream Brightening Cleanser","200 ml",980,'Cleansers','bioderma-pigmentbio-foaming-cream-200ml.png'],
  ['bioderma-pigmentbio-sensitive-areas-75ml',"Pigmentbio Sensitive Areas Targeted Brightening Care","75 ml",986.25,'Moisturizers','bioderma-pigmentbio-sensitive-areas-75ml.png'],
  ['bioderma-sensibio-forte-rapid-soothing-care-40ml',"Sensibio Forte Rapid Soothing Care","40 ml",855,'Moisturizers','bioderma-sensibio-forte-rapid-soothing-care-40ml.png'],
  ['bioderma-sensibio-gel-moussant-200ml',"Sensibio Gel Moussant Soothing Micellar Cleansing Foaming Gel","200 ml",817.5,'Cleansers','bioderma-sensibio-gel-moussant-200ml.png'],
  ['bioderma-sensibio-h2o-250ml',"Sensibio H2O Micellar Water","250 ml",880,'Cleansers','bioderma-sensibio-h2o-250ml.png'],
  ['bioderma-sebium-gel-moussant-200ml',"Sébium Gel Moussant Purifying Cleansing Foaming Gel","200 ml",787.5,'Cleansers','bioderma-sebium-gel-moussant-200ml.png'],
  ['bioderma-sebium-gel-moussant-500ml',"Sébium Gel Moussant Purifying Cleansing Foaming Gel","500 ml",1117.5,'Cleansers','bioderma-sebium-gel-moussant-500ml.png'],
  ['bioderma-sebium-hydra-40ml',"Sébium Hydra Ultra-Moisturising Compensating Care","40 ml",855,'Moisturizers','bioderma-sebium-hydra-40ml.png'],
].map(([id,name,size,price,category,image])=>({id,name:'Bioderma '+name,brand:'Bioderma',brandGroup:'Imported',size,price,category,image:'/beauty/assets/bioderma/'+image}));

export { bioderma };
