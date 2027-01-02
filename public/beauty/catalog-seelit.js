// See-lit — 17 products. The owner's sheet has 21 rows; three pairs are the same product re-listed
// (Hyaluronic & Vitamin B Plumping Serum, Retinol-B3 Face Serum, and the Vitamin C serum, each posted once
// as "2 in 1"/"5 in 1" at 178 on 9 Nov and again at 174.4 on 21 Nov). Newest price used: 174.4.
// The After Sun Moisturizing Spray 120 ml is not listed: the brand's store has no page or packshot for it
// and the only channel image is a 151x201 thumbnail, too small to show sharp without upscaling.
// Site price = cost x 1.25: 102.5 -> 128.13, 174.4 -> 218, 75 -> 93.75, 175.4 -> 219.25, 164.74 -> 205.93,
// 183 -> 228.75, 91.55 -> 114.44.
// The four roll-ons are the supplier's two-piece packs, listed as packs at the pack price.
// Images: official packshots from see-lit.com, cut on transparency at 1000x1200, product ~84% of the height.
const seelit = [
  ['sl-facial-cleanser',"Hyaluronic Facial Cleanser","150 ml",133.13,'Cleansers','sl-facial-cleanser.webp'],
  ['sl-advanced-niacinamide',"Advanced Serum Niacinamide 12% + Zinc Gluconate","30 ml",223,'Serums','sl-advanced-niacinamide.webp'],
  ['sl-elixir-argireline',"Elixir Argireline - Q10 Age Restoring Serum","30 ml",223,'Serums','sl-elixir-argireline.webp'],
  ['sl-ha-vitamin-b-serum',"Hyaluronic & Vitamin B Plumping Serum","30 ml",223,'Serums','sl-ha-vitamin-b-serum.webp'],
  ['sl-intense-depuffing',"Intense De-puffing Serum Caffeine + EGCG","30 ml",223,'Serums','sl-intense-depuffing.webp'],
  ['sl-lip-balm',"Lip Balm With Hyaluronic Acid","15 g",98.75,'Lip care','sl-lip-balm.webp'],
  ['sl-professional-blemish',"Professional Blemish & Age Defense Serum AHA + BHA + Phloretin","30 ml",223,'Scrubs','sl-professional-blemish.webp'],
  ['sl-retinol-b3-serum',"Retinol - B3 Face Serum","30 ml",223,'Serums','sl-retinol-b3-serum.webp'],
  ['sl-vitamin-c-serum',"Skin Lightening Vitamin C Serum 5 in 1","30 ml",223,'Serums','sl-vitamin-c-serum.webp'],
  ['sl-sunscreen-gel',"Sunscreen Cream Gel SPF 50+","50 g",224.25,'Sun care','sl-sunscreen-gel.webp'],
  ['sl-sunscreen-lotion',"Sunscreen Lotion SPF 50+","50 g",224.25,'Sun care','sl-sunscreen-lotion.webp'],
  ['sl-sunscreen-spray',"Sunscreen Spray SPF 50+","120 ml",210.93,'Sun care','sl-sunscreen-spray.webp'],
  ['sl-rollon-cool-breeze-2pack',"Whitening Deodorant Roll-on 48HR Cool Breeze (2 Packs)","50 ml",233.75,'Deodorants','sl-rollon-cool-breeze-2pack.webp'],
  ['sl-rollon-cotton-candy',"Whitening Deodorant Roll-on 48HR Cotton Candy (2 Packs)","50 ml",233.75,'Deodorants','sl-rollon-cotton-candy.webp'],
  ['sl-rollon-fresh-2pack',"Whitening Deodorant Roll-on 48HR Fresh (2 Packs)","50 ml",233.75,'Deodorants','sl-rollon-fresh-2pack.webp'],
  ['sl-rollon-oud-2pack',"Whitening Deodorant Roll-on 48HR Oud (2 Packs)","50 ml",233.75,'Deodorants','sl-rollon-oud-2pack.webp'],
  ['sl-rollon-sport-pulse',"Whitening Deodorant Roll-on 48HR Sport Pulse For Men","50 ml",119.44,'Deodorants','sl-rollon-sport-pulse.webp']
].map(([id,name,size,price,category,image])=>({id,name:'See-lit '+name,brand:'See-lit',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/see-lit/'+image}));

export { seelit };
