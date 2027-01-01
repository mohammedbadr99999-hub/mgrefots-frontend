// Nuto Shell — 6 products, 1 Jan 2027, from the Egyptian channel sheet (كل المنتجات - المصري), sheet2.
// Price = sheet cost x 1.25: 249->311.25 for the five 250 ml body gel oils, 220->275 for the 465 ml Dara's body lotion.
// Sizes are read off the packs (250 ml / 465 ml) and match his sheet.
// Skipped: the sheet row that lists three scents in one line at 249 ("Pistachio & Magnolia / Argan & Pomegranate / Coconut & Cocoa")
// is the same three products listed again, not a fourth product.
// Held: Nuto Shell x Dara's Ice Cream Hand Wash — no size in the sheet, so no size was guessed.
// Images: white-background pack shots from Egyptian retailers; the transparent bottles are cut with flood_white, the pink Dara
// packs with u2net because their pale edges wash out.
const nutoShell = [
  ['nuto-shell-argan-pomegranate-body-gel-oil-250ml',"Argan & Pomegranate Body Gel Oil","250 ml",311.25,'Body care','nuto-shell-argan-pomegranate-body-gel-oil-250ml.webp'],
  ['nuto-shell-coconut-cocoa-body-gel-oil-250ml',"Coconut & Cocoa Body Gel Oil","250 ml",311.25,'Body care','nuto-shell-coconut-cocoa-body-gel-oil-250ml.webp'],
  ['nuto-shell-macadamia-rosewater-body-gel-oil-250ml',"Macadamia & Rosewater Body Gel Oil","250 ml",311.25,'Body care','nuto-shell-macadamia-rosewater-body-gel-oil-250ml.webp'],
  ['nuto-shell-pistachio-magnolia-body-gel-oil-250ml',"Pistachio & Magnolia Body Gel Oil","250 ml",311.25,'Body care','nuto-shell-pistachio-magnolia-body-gel-oil-250ml.webp'],
  ['nuto-shell-dara-ice-cream-body-gel-oil-250ml',"x Dara's Ice Cream Body Gel Oil","250 ml",311.25,'Body care','nuto-shell-dara-ice-cream-body-gel-oil-250ml.webp'],
  ['nuto-shell-dara-ice-cream-body-lotion-465ml',"x Dara's Ice Cream Indulging & Nourishing Body Lotion","465 ml",275,'Body care','nuto-shell-dara-ice-cream-body-lotion-465ml.webp']
].map(([id,name,size,price,category,image])=>({id,name:'Nuto Shell '+name,brand:'Nuto Shell',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/nuto-shell/'+image}));

export { nutoShell };
