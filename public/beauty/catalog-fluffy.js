// Fluffy — 4 products, official packshots from the brand's own store fluffycosmetics.com.
// Site price = cost x 1.25: 28 -> 35, 56 -> 70.
// The rest of the sheet is held: the brand has discontinued the older scent line (English Flowers,
// Good Summer, Natural Richness, Pomegranate, Soft Moisturizing, Soft Charm, Rose Whisper, Tropical Kiss,
// Golden Desire), so those pages now 404 and the only photos of them are shop-shelf phone snaps in the
// supplier's channel. The Coconut Milk Cream row also disagrees on size (sheet 150 g, store 100 g).
const fluffy = [
  ['fl-aloe-gel-cream-250',"Aloe Vera 99% Moisturizing Gel Cream","250 g",35,'Moisturizers','fl-aloe-gel-cream-250.webp'],
  ['fl-rose-gel-250',"Rose Gel 99% Moisturizing Cream","250 g",35,'Moisturizers','fl-rose-gel-250.webp'],
  ['fl-vitamin-c-face-gel-250',"Vitamin-C Face Gel","250 g",35,'Moisturizers','fl-vitamin-c-face-gel-250.webp'],
  ['fl-foaming-cleanser-150',"Foaming Face Cleanser","150 ml",70,'Cleansers','fl-foaming-cleanser-150.webp']
].map(([id,name,size,price,category,image])=>({id,name:'Fluffy '+name,brand:'Fluffy',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/fluffy/'+image}));

export { fluffy };
