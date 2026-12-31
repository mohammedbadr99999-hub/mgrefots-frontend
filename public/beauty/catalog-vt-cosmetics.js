// VT Cosmetics — 2 products, built 2026-12-19 from the Sho3la imported channel and the imported workbook (كل المنتجات - المستورد).
// Site price = supplier cost x 1.25 (820 -> 1025, 900 -> 1125). No price change on 31 Dec.
// Count check: the workbook has one row (Cica Collagen Mask); the supplier channel lists that row plus Reedle Shot 100; the Egyptian channel has no VT posts.
// 31 Dec: full brand pass — both packs rebuilt from the brand's own store (globalvt-cosmetics.com, Shopify CDN, 2000 px / 1500 px).
//   Reedle Shot 100 v2: the studio bottle, the white swatch behind it cropped away, cut on transparency, 1400x1800 at 93% fill.
//   Cica Collagen Mask v2: the brand's closed-box-plus-sheet-mask shot, cut on transparency, 1400x1800 at 94% width fill (the pack is wide, so width is what fills).
//   Both replace 700x900 cuts that were soft on the card.
// Images: /beauty/assets/vt-cosmetics/ — 1400x1800 transparent webp.
const vtCosmetics = [
  ['vt-cica-collagen-mask-30-sheets-320g',"Cica Collagen Mask 30 Sheets","320 g",1025,'Masks','vt-cica-collagen-mask-30-sheets-320g-v2.webp'],
  ['vt-reedle-shot-100-50ml',"Reedle Shot 100","50 ml",1125,'Serums','vt-reedle-shot-100-50ml-v2.webp'],
].map(([id,name,size,price,category,image])=>({id,name:'VT Cosmetics '+name,brand:'VT Cosmetics',brandGroup:'Imported',size,price,category,image:'/beauty/assets/vt-cosmetics/'+image}));

export { vtCosmetics };
