// StarVille — 33 products, built 2026-12-18 from the Sho3la workbooks (المنتجات المصرية / StarVille.xlsx,
// newest dated row per product; the 56 rows in the workbook are 33 products plus the imported-channel duplicates).
// Site price = supplier cost x 1.25, the same rule as the other blocks in catalog.js.
// Images: /beauty/assets/starville/ — upload the .webp files from this folder there.
const starville = [
  ['starville-acne-prone-skin-cream-60g',"Acne-Prone Skin Cream","60 g",155.63,'Moisturizers','starville-acne-prone-skin-cream-60g-studio.webp'],
  ['starville-acne-prone-skin-face-mask',"Acne-Prone Skin Face Mask","",52.5,'Masks','starville-acne-prone-skin-face-mask-studio.webp'],
  ['starville-acne-prone-skin-lotion-230ml',"Acne-Prone Skin Lotion","230 ml",276.25,'Toners','starville-acne-prone-skin-lotion-230ml-studio.webp'],
  ['starville-eye-contour-gel-30g',"Eye Contour Gel","30 g",212.5,'Eye care','starville-eye-contour-gel-30g-studio.webp'],
  ['starville-facial-cleanser-gel-tea-tree-oil-100ml',"Facial Cleanser Gel Tea Tree Oil","100 ml",81.25,'Cleansers','starville-facial-cleanser-gel-tea-tree-oil-100ml-studio.webp'],
  ['starville-facial-cleanser-gel-tea-tree-oil-200ml',"Facial Cleanser Gel Tea Tree Oil","200 ml",118.88,'Cleansers','starville-facial-cleanser-gel-tea-tree-oil-200ml-studio.webp'],
  ['starville-facial-cleanser-gel-tea-tree-oil-400ml',"Facial Cleanser Gel Tea Tree Oil","400 ml",189.63,'Cleansers','starville-facial-cleanser-gel-tea-tree-oil-400ml-studio.webp'],
  ['starville-facial-cleanser-hydro-gel-200ml',"Facial Cleanser Hydro Gel","200 ml",140.63,'Cleansers','starville-facial-cleanser-hydro-gel-200ml-studio.webp'],
  ['starville-femme-intimate-cleansing-wash-hydrate-200ml',"Femme Intimate Cleansing Wash Hydrate","200 ml",152.5,'Cleansers','starville-femme-intimate-cleansing-wash-hydrate-200ml-studio-v2.webp'],
  ['starville-hyaluronic-acid-serum-30ml',"Hyaluronic Acid Serum 3%","30 ml",271.88,'Serums','starville-hyaluronic-acid-serum-30ml-studio.webp'],
  ['starville-micellar-water-wipes-50',"Micellar Water Wipes","50 wipes",106.25,'Cleansers','starville-micellar-water-wipes-50-studio.webp'],
  ['starville-vitamin-c-serum-30ml',"Vitamin C Serum 10%","30 ml",271.88,'Serums','starville-vitamin-c-serum-30ml-studio.webp'],
  ['starville-whitening-cleanser-alpha-arbutin-100ml',"Whitening Cleanser with Alpha Arbutin","100 ml",97.63,'Cleansers','starville-whitening-cleanser-alpha-arbutin-100ml-studio.webp'],
  ['starville-whitening-cleanser-200ml',"Whitening Cleanser with Alpha Arbutin","200 ml",153.00,'Cleansers','starville-whitening-cleanser-200ml-studio.webp'],
  ['starville-whitening-cleanser-400ml',"Whitening Cleanser","400 ml",228.13,'Cleansers','starville-whitening-cleanser-400ml-studio.webp'],
  ['starville-whitening-cream-60g',"Whitening Cream","60 g",110.63,'Moisturizers','starville-whitening-cream-60g-studio.webp'],
  ['starville-whitening-face-mask',"Whitening Face Mask","",56.25,'Masks','starville-whitening-face-mask-studio.webp'],
  ['starville-whitening-gel-night-care-60g',"Whitening Gel Night Care","60 g",144.38,'Moisturizers','starville-whitening-gel-night-care-60g-studio-v2.webp'],
  ['starville-acne-prone-skin-gel-30g',"Acne-Prone Skin Gel","30 g",101.88,'Moisturizers','starville-acne-prone-skin-gel-30g-studio.webp'],
  ['starville-acne-prone-skin-soap-90g',"Acne-Prone Skin Soap","90 g",56.25,'Cleansers','starville-acne-prone-skin-soap-90g-studio.webp'],
  ['starville-whitening-care-soap-90g',"Whitening Care Soap","90 g",56.25,'Cleansers','starville-whitening-care-soap-90g-studio.webp'],
  ['starville-whitening-roll-on-fresh-breeze-60ml',"Whitening Roll-On Antiperspirant Fresh Breeze","60 ml",137.5,'Deodorants','starville-whitening-roll-on-fresh-breeze-60ml.webp','starville/starville-whitening-roll-on-fresh-breeze-60ml-pack.webp','1 PC · 60 ml'],
  ['starville-whitening-roll-on-hair-reducer-60ml',"Whitening Roll-On Antiperspirant Hair Reducer","60 ml",143.75,'Deodorants','starville-whitening-roll-on-hair-reducer-60ml.webp','starville/starville-whitening-roll-on-hair-reducer-60ml-pack.webp','1 PC · 60 ml'],
  ['starville-whitening-roll-on-smooth-move-60ml',"Whitening Roll-On Antiperspirant Smooth Move","60 ml",144.38,'Deodorants','starville-whitening-roll-on-smooth-move-60ml.webp','starville/starville-whitening-roll-on-smooth-move-60ml-pack.webp','1 PC · 60 ml'],
  ['starville-whitening-roll-on-light-pink-60ml',"Whitening Roll-On Antiperspirant Light Pink","60 ml",127.5,'Deodorants','starville-whitening-roll-on-light-pink-60ml.webp','starville/starville-whitening-roll-on-light-pink-60ml-pack.webp','1 PC · 60 ml'],
  ['starville-whitening-roll-on-red-berry-60ml',"Whitening Roll-On Antiperspirant Red Berry","60 ml",127.5,'Deodorants','starville-whitening-roll-on-red-berry-60ml.webp','starville/starville-whitening-roll-on-red-berry-60ml-pack.webp','1 PC · 60 ml'],
  ['starville-whitening-antiperspray-fresh-breeze-200ml',"Whitening Antiperspirant Spray Fresh Breeze","200 ml",155.0,'Deodorants','starville-whitening-antiperspray-fresh-breeze-200ml-studio.webp'],
  ['starville-whitening-antiperspray-lavender-grace-200ml',"Whitening Antiperspirant Spray Lavender Grace","200 ml",152.88,'Deodorants','starville-whitening-antiperspray-lavender-grace-200ml-studio.webp'],
  ['starville-whitening-antiperspray-light-pink-200ml',"Whitening Antiperspirant Spray Light Pink","200 ml",155.0,'Deodorants','starville-whitening-antiperspray-light-pink-200ml-studio.webp'],
].map(([id,name,size,price,category,image,pack,qty])=>({id,name:'StarVille '+name,brand:'StarVille',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/starville/'+image,pack:pack?'/beauty/assets/'+pack:undefined,qty:qty||undefined}));

export { starville };
