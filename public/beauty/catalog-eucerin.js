// Eucerin — 9 products, all imported. Built 2026-12-19 from the Sho3la imported channel and the imported workbook (كل المنتجات - المستورد).
// Site price = supplier cost x 1.25 (925 -> 1156, 500 -> 625, 780 -> 975, 1200 -> 1500, 720 -> 900).
// Count check: the imported workbook's nine rows are nine products; the supplier channel lists the same nine (two posted twice); the Egyptian channel returns no posts for Eucerin in either script.
// Images: /beauty/assets/eucerin/ — transparent 700x900 single-pack shots. Most came from Nice One; the Even Pigment body lotion from the Watsons listing (pack annotates 200 ML) and the Roughness Relief Cream from a retail listing that shows the front label.
const eucerin = [
  ['eucerin-advanced-repair-cream-454g',"Advanced Repair Cream","454 g",1156,'Moisturizers','adv-repair-cream-454.png'],
  ['eucerin-advanced-repair-hand-cream-78g',"Advanced Repair Hand Cream","78 g",625,'Body care','adv-repair-hand-78.png'],
  ['eucerin-advanced-repair-lotion-500ml',"Advanced Repair Lotion","500 ml",975,'Moisturizers','adv-repair-lotion-500.png'],
  ['eucerin-even-pigment-perfector-daily-body-lotion-200ml',"Even Pigment Perfector Daily Body Lotion","200 ml",1500,'Body care','even-pigment-200.png'],
  ['eucerin-q10-anti-wrinkle-face-cream-48g',"Q10 Anti-Wrinkle Face Cream","48 g",900,'Moisturizers','q10-day-48.png'],
  ['eucerin-q10-revitalize-night-cream-48g',"Q10 Revitalize Night Cream","48 g",900,'Moisturizers','q10-night-48.png'],
  ['eucerin-roughness-relief-cream-454g',"Roughness Relief Cream","454 g",1156,'Moisturizers','rough-cream-454.png'],
  ['eucerin-roughness-relief-lotion-500ml',"Roughness Relief Lotion","500 ml",975,'Moisturizers','rough-lotion-500.png'],
  ['eucerin-urearepair-plus-5-urea-hand-cream-75ml',"UreaRepair Plus 5% Urea Hand Cream","75 ml",625,'Body care','urea-hand-75.png'],
].map(([id,name,size,price,category,image])=>({id,name:'Eucerin '+name,brand:'Eucerin',brandGroup:'Imported',size,price,category,image:'/beauty/assets/eucerin/'+image}));

export { eucerin };
