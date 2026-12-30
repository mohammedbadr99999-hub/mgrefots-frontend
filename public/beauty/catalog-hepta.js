// Hepta — 5 products, built 2026-12-20 from the Sho3la Egyptian workbook (كل المنتجات - المصري), rows 452-459.
// Site price = supplier cost x 1.25. The workbook's eight rows are five products after merging repeats.
// 31 Dec: the owner corrected two prices directly — Carbamide 10% 80 (was 67.5, sheet 54) and Panthenol Max 100
// (was 91.25, sheet 73). The other three still equal the workbook's cost x 1.25.
// The Panthenol Plus Carbamide photo was replaced with a complete studio shot (reedyph 2000x2000); the old cut
// clipped the tube's base. New file: hepta-panthenol-plus-carbamide-cream-50g-v2.webp.
// 31 Dec: Pink v5 = ehepta box+tube, whole tube with its cap, 94% fill (v2 lost the tube's top in the cutout).
// 31 Dec: Twenty uses the brand's box+tube shot, enlarged to the section's fill (owner: the studio tube shot was ugly,
// keep the previous pack and make it bigger).
// 31 Dec: the owner set three prices directly: Panthenol Pink 120 (was 106.25, sheet 85), Carbamide Twenty 100
// (was 90, sheet 72) and, in the earlier deploy, Carbamide 10% 80 and Panthenol Max 100. Pink and Carbamide Twenty had a small
// floating carton shot. Pink now uses the brand's box+tube photo (noon 1500x2045); Twenty uses the brand's studio
// tube shot (ehepta 4252x4252) because its box+tube file is only 1080 px and cannot fill the frame without upscaling.
// Both are native pixels, no upscale.
// Images: /beauty/assets/hepta/ — 1400x1800 transparent webp, box renders for the two newest.
// Details blocks are Hepta-only: the template renders them only when a product carries `details`.
const hepta = [
  ['hepta-carbamide-10-urea-cream-50g',"Carbamide 10% Urea Cream","50 g",80,'Moisturizers','hepta-carbamide-10-urea-cream-50g.webp'],
  ['hepta-panthenol-max-cream-50g',"Panthenol Max Cream","50 g",120,'Moisturizers','hepta-panthenol-max-cream-50g.webp'],
  ['hepta-panthenol-plus-carbamide-cream-50g',"Panthenol Plus Carbamide 2-in-1 Cream","50 g",110,'Moisturizers','hepta-panthenol-plus-carbamide-cream-50g-v2.webp'],
  ['hepta-carbamide-twenty-20-urea-cream-50g',"Carbamide Twenty 20% Urea Cream","50 g",100,'Moisturizers','hepta-carbamide-twenty-20-urea-cream-50g-v4.webp'],
  ['hepta-panthenol-pink-cream-50g',"Panthenol Pink Cream","50 g",120,'Moisturizers','hepta-panthenol-pink-cream-50g-v5.webp'],
].map(([id,name,size,price,category,image])=>({id,name:'Hepta '+name,brand:'Hepta',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/hepta/'+image}));

const heptaDetails = {
  'hepta-carbamide-10-urea-cream-50g': {
    ingredients: 'يوريا 10%.',
    benefit: 'ترطيب قوي للجلد الجاف والمتقشر وتنعيم المناطق الخشنة مع تهدئة الإحساس بالحكة.',
    usage: 'طبقة رقيقة على الجلد الجاف أو الخشن زي الكوعين والركبتين والكعبين مرة أو مرتين يوميًا.',
  },
  'hepta-carbamide-twenty-20-urea-cream-50g': {
    ingredients: 'يوريا 20% + ألفا هيدروكسي أسيد + سيراميدات، خالي من البارابين.',
    benefit: 'تقشير غني وترطيب فائق وتهدئة للجلد الجاف جدًا والذي يميل للحكة.',
    usage: 'طبقة رقيقة على بشرة نظيفة في المناطق الخشنة مرة يوميًا أو حسب تحمل البشرة.',
  },
  'hepta-panthenol-max-cream-50g': {
    ingredients: 'بانثينول 5% + هيالورونيك أسيد + سيراميدات + كولاجين متحلل + بيوتين + فيتامين C و E.',
    benefit: 'ترطيب طويل المدى وتنعيم وحماية لحاجز البشرة، للوجه والجسم.',
    usage: 'طبقة رقيقة على بشرة نظيفة مرة أو مرتين يوميًا.',
  },
  'hepta-panthenol-pink-cream-50g': {
    ingredients: 'بانثينول + ألفا أربوتين + بيسابولول + فيتامين C و E + نياسيناميد.',
    benefit: 'ترطيب وتهدئة للمناطق الحساسة مع تفتيح لطيف للون.',
    usage: 'طبقة رقيقة على المنطقة المطلوبة مرة أو مرتين يوميًا.',
  },
  'hepta-panthenol-plus-carbamide-cream-50g': {
    ingredients: 'بانثينول 2% + كارباميد 10% + فيتامين E + بيسابولول + أوميغا 6 و 9.',
    benefit: 'ترطيب وتهدئة ودعم للجلد الجاف في تركيبة مزدوجة.',
    usage: 'طبقة رقيقة على الجلد الجاف في الجسم أو المناطق الخشنة مرة أو مرتين يوميًا.',
  },
};
const heptaWithDetails = hepta.map(product => heptaDetails[product.id] ? {...product, details: heptaDetails[product.id]} : product);

export { heptaWithDetails as hepta };
