// Sanosan — 5 products, from the Sho3la Egypt channel posts of 26 Dec 2026 (posts 2445-2453).
// Site price = supplier cost x 1.25. brandGroup is Egyptian: the products come from the Egypt channel.
// Sizes are the ones printed on the supplier's own pack photos in those posts: bath & shampoo 500 ml,
// chamomile shampoo 200 ml, care lotion 200 ml, nappy rash cream 150 ml, care cream 100 ml.
// Images: /beauty/assets/sanosan/ — transparent 1000x1200 packshots. The nappy cream tub and the
// care cream tube are the official sanosanegypt.com renders of the exact packaging the supplier sells.
const sanosan = [
  ['sanosan-baby-bath-shampoo-milk-protein',"Baby Bath & Shampoo with Milk Protein","500 ml",487.89,'Body care','sanosan-baby-bath-shampoo-milk-protein.png'],
  ['sanosan-baby-care-cream-milk-protein',"Baby Care Cream with Milk Protein","100 ml",357.5,'Body care','sanosan-baby-care-cream-milk-protein.png'],
  ['sanosan-baby-care-lotion-milk-protein',"Baby Care Lotion with Milk Protein","200 ml",308.93,'Body care','sanosan-baby-care-lotion-milk-protein.png'],
  ['sanosan-baby-chamomile-shampoo-milk-protein',"Baby Chamomile Shampoo with Milk Protein","200 ml",295,'Hair care','sanosan-baby-chamomile-shampoo-milk-protein.png'],
  ['sanosan-baby-nappy-rash-cream-zinc',"Baby Nappy Rash Cream with Zinc & Milk Protein","150 ml",527.5,'Body care','sanosan-baby-nappy-rash-cream-zinc.png'],
].map(([id,name,size,price,category,image])=>({id,name:'Sanosan '+name,brand:'Sanosan',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/sanosan/'+image}));

export { sanosan };
