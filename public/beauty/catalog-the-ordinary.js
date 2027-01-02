// The Ordinary — 11 products, built 2026-12-19 from the Sho3la imported workbook (كل المنتجات - المستورد).
// NOT PUBLISHED: the ranking sheet flags this brand for authenticity verification before it goes live.
// Site price = supplier cost x 1.25.
// Images: /beauty/assets/the-ordinary/ — transparent 700x900 pack shots cut from retailer originals.
const theOrdinary = [
  ['the-ordinary-aha-30-bha-2-peeling-solution',"AHA 30% + BHA 2% Peeling Solution","30 ml",855,'Exfoliators','the-ordinary-aha-30-bha-2-peeling-solution.png'],
  ['the-ordinary-alpha-arbutin-2-ha',"Alpha Arbutin 2% + HA","30 ml",880,'Serums','the-ordinary-alpha-arbutin-2-ha.png'],
  ['the-ordinary-azelaic-acid-suspension-10',"Azelaic Acid Suspension 10%","30 ml",900,'Exfoliators','the-ordinary-azelaic-acid-suspension-10.png'],
  ['the-ordinary-caffeine-solution-5-egcg',"Caffeine Solution 5% + EGCG","30 ml",867.5,'Eye care','the-ordinary-caffeine-solution-5-egcg.png'],
  ['the-ordinary-glycolic-acid-7-toner-240ml',"Glycolic Acid 7% Exfoliating Toner","240 ml",1317.5,'Toners','the-ordinary-glycolic-acid-7-toner-240ml.png'],
  ['the-ordinary-glycolic-acid-7-toner-100ml',"Glycolic Acid 7% Exfoliating Toner","100 ml",967.5,'Toners','the-ordinary-glycolic-acid-7-toner-100ml.png'],
  ['the-ordinary-hyaluronic-acid-2-b5',"Hyaluronic Acid 2% + B5","30 ml",867.5,'Serums','the-ordinary-hyaluronic-acid-2-b5.png'],
  ['the-ordinary-lactic-acid-10-ha',"Lactic Acid 10% + HA","30 ml",792.5,'Exfoliators','the-ordinary-lactic-acid-10-ha.png'],
  ['the-ordinary-multi-peptide-lash-brow-serum',"Multi-Peptide Lash and Brow Serum","5 ml",442.5,'Serums','the-ordinary-multi-peptide-lash-brow-serum.png'],
  ['the-ordinary-multi-peptide-hair-density-serum',"Multi-Peptide Serum for Hair Density","60 ml",992.5,'Hair care','the-ordinary-multi-peptide-hair-density-serum.png'],
  ['the-ordinary-niacinamide-10-zinc-1',"Niacinamide 10% + Zinc 1%","30 ml",880,'Serums','the-ordinary-niacinamide-10-zinc-1.png'],
  ['the-ordinary-salicylic-acid-2-solution',"Salicylic Acid 2% Solution","30 ml",867.5,'Exfoliators','the-ordinary-salicylic-acid-2-solution.png'],
  ['the-ordinary-soothing-barrier-support-serum',"Soothing & Barrier Support Serum","30 ml",880,'Serums','the-ordinary-soothing-barrier-support-serum.png'],
  ['the-ordinary-vitamin-c-suspension-23-ha-spheres-2',"Vitamin C Suspension 23% + HA Spheres 2%","30 ml",875,'Serums','the-ordinary-vitamin-c-suspension-23-ha-spheres-2.png'],
].map(([id,name,size,price,category,image])=>({id,name:'The Ordinary '+name,brand:'The Ordinary',brandGroup:'Imported',size,price,category,image:'/beauty/assets/the-ordinary/'+(id==='the-ordinary-caffeine-solution-5-egcg'?image:image.replace('.png','-cutout.png'))}));

export { theOrdinary };
