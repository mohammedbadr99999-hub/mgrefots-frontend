// Karseell — 4 products, all imported. Built 2026-12-19 from the Sho3la imported channel and the imported workbook (كل المنتجات - المستورد).
// Site price = supplier cost x 1.25 (650 -> 813, 540 -> 675, 590 -> 738, 550 -> 688).
// Count check: the channel lists these four in its 10 Oct 2026 price list; the older 19 Jul posts carry the same items under the pre-rename names (Maca Power Collagen Hair Mask 650, Maca Power Repair Conditioner 590, Maca Power Essence Oil 590), so they fold into these rows and the newest price wins.
// Parked: the Arabic bundle rows (زيت كارسيل 800, ماسك كارسيل 700, حمام كريم 480 بدل 550) name no size and are older than the dated rows.
// Images: /beauty/assets/karseell/ — transparent 700x900 single-pack shots from the brand's own store and a retail listing.
const karseell = [
  ['karseell-maca-power-collagen-hair-mask-500ml',"Maca Power Collagen Hair Mask","500 ml",813,'Hair care','karseell-maca-power-collagen-hair-mask-500ml.png'],
  ['karseell-maca-power-essence-repair-conditioner-500ml',"Maca Power Essence Repair Conditioner","500 ml",675,'Hair care','karseell-maca-power-essence-repair-conditioner-500ml.png'],
  ['karseell-maca-power-essence-anti-hair-loss-shampoo-500ml',"Maca Power Essence Anti-Hair Loss Shampoo","500 ml",688,'Hair care','karseell-maca-power-essence-anti-hair-loss-shampoo-500ml.png'],
  ['karseell-maca-power-essence-oil-50ml',"Maca Power Essence Oil","50 ml",738,'Hair care','karseell-maca-power-essence-oil-50ml.png'],
].map(([id,name,size,price,category,image])=>({id,name:'Karseell '+name,brand:'Karseell',brandGroup:'Imported',size,price,category,image:'/beauty/assets/karseell/'+image}));

export { karseell };
