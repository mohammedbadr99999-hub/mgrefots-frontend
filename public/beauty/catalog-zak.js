// ZAK — 7 eau-de-toilette fragrances. The owner's sheet has 8 rows: "Zac black for men" (7 Dec) and
// "Zak Black For Men (175 ml)" (3 Oct) are the same bottle, so Black is listed once; the Arabic ZAK Bold row
// is a different fragrance and is included. Every bottle is 175 ml per the channel posts and the packs.
// Site price = cost x 1.25: 194 -> 242.5.
// Images: official packshots from the brand's own store zakmen.com, cut on transparency at 1000x1200,
// product ~84% of the height. Category uses the site's "Fragrance" key (العطور), the same one Lattafa uses.
const zak = [
  ['zak-black',"Black for Men","175 ml",247.5,'Fragrance','zak-black.webp'],
  ['zak-bold',"Bold","175 ml",247.5,'Fragrance','zak-bold.webp'],
  ['zak-carbon-black',"Carbon Black","175 ml",247.5,'Fragrance','zak-carbon-black.webp'],
  ['zak-falcon',"Falcon","175 ml",247.5,'Fragrance','zak-falcon.webp'],
  ['zak-fierce',"Fierce","175 ml",247.5,'Fragrance','zak-fierce.webp'],
  ['zak-rebel',"Rebel","175 ml",247.5,'Fragrance','zak-rebel.webp'],
  ['zak-titanium',"Titanium for Men","175 ml",247.5,'Fragrance','zak-titanium.webp']
].map(([id,name,size,price,category,image])=>({id,name:'ZAK '+name,brand:'ZAK',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/zak/'+image}));

export { zak };
