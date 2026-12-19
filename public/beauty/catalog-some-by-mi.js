// Some By Mi — 3 products, built 2026-12-19 from the Sho3la imported workbook (كل المنتجات - المستورد).
// Site price = supplier cost x 1.25. Newest dated supplier post wins per product.
// Count check: the Sho3la imported channel carries these 3 singles plus a Retinol Intense Trial Kit (a set, parked); the Egyptian channel has no Some By Mi posts.
// Images: /beauty/assets/some-by-mi/ — transparent 700x900 pack shots, sizes read from the pack labels (120 g on the cleanser).
const someByMi = [
  ['some-by-mi-bye-bye-blackhead-30-days-miracle-green-tea-tox-bubble-cleanser-120g',"Bye Bye Blackhead 30 Days Miracle Green Tea Tox Bubble Cleanser","120 g",812.5,'Cleansers','some-by-mi-bye-bye-blackhead-30-days-miracle-green-tea-tox-bubble-cleanser-120g.png'],
  ['some-by-mi-pdrn-spirulina-poreless-primer-10g',"PDRN Spirulina Poreless Primer","10 g",862.5,'Essences','some-by-mi-pdrn-spirulina-poreless-primer-10g.png'],
  ['some-by-mi-retinol-intense-advanced-triple-action-eye-cream-30ml',"Retinol Intense Advanced Triple Action Eye Cream","30 ml",875,'Eye care','some-by-mi-retinol-intense-advanced-triple-action-eye-cream-30ml.png'],
].map(([id,name,size,price,category,image])=>({id,name:'Some By Mi '+name,brand:'Some By Mi',brandGroup:'Imported',size,price,category,image:'/beauty/assets/some-by-mi/'+image}));

export { someByMi };
