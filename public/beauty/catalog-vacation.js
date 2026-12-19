// Vacation — 10 products, built 2026-12-19 from the Sho3la Egyptian workbook (كل المنتجات - المصري), rows 914-931.
// Sizes read from the brand's own store (e-majestic.com / Majestic, the UK-formulated Vacation line).
// Site price = supplier cost x 1.25.
// Workbook rows that are 1+1 deodorant or 1+1 sunscreen offers do not go live as single units.
// Images: /beauty/assets/vacation/ — transparent 700x900 pack shots.
const vacation = [
  ['vacation-aqua-repair-air-wash-micellar-water-200ml',"Aqua-Repair Air Wash Micellar Water","200 ml",142.5,'Cleansers','vacation-aqua-repair-air-wash-micellar-water-200ml.png'],
  ['vacation-aqua-repair-body-milk-triple-action-300ml',"Aqua-Repair Body Milk Triple Action 120hrs","300 ml",153.75,'Body care','vacation-aqua-repair-body-milk-triple-action-300ml.png'],
  ['vacation-hydra-bomb-watermelon-hand-cream-60ml',"Hydra Bomb Watermelon Hand Cream","60 ml",93.75,'Body care','vacation-hydra-bomb-watermelon-hand-cream-60ml.png'],
  ['vacation-hyaluronic-acid-serum-3-30ml',"Hyaluronic Acid Serum 3%","30 ml",356.25,'Serums','vacation-hyaluronic-acid-serum-3-30ml.png'],
  ['vacation-niacinamide-serum-10-30ml',"Niacinamide Serum 10% + Zinc PCA","30 ml",306.25,'Serums','vacation-niacinamide-serum-10-30ml.png'],
  ['vacation-retinol-serum-30ml',"Retinol Serum 1%","30 ml",361.25,'Serums','vacation-retinol-serum-30ml.png'],
  ['vacation-vitamin-c-serum-10-30ml',"Vitamin C Serum 10%","30 ml",300.63,'Serums','vacation-vitamin-c-serum-10-30ml.png'],
  ['vacation-sebio-control-cleansing-gel-200ml',"Sebio-Control Cleansing Gel","200 ml",145,'Cleansers','vacation-sebio-control-cleansing-gel-200ml.png'],
  ['vacation-sebio-control-moisturizer-cream-gel-60ml',"Sebio-Control Moisturizer Cream Gel","60 ml",118.75,'Moisturizers','vacation-sebio-control-moisturizer-cream-gel-60ml.png'],
  ['vacation-sebio-control-purifying-skin-toner-200ml',"Sebio-Control Purifying Skin Toner","200 ml",218.75,'Toners','vacation-sebio-control-purifying-skin-toner-200ml.png'],
].map(([id,name,size,price,category,image])=>({id,name:'Vacation '+name,brand:'Vacation',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/vacation/'+image}));

export { vacation };
