// Drakon — 7 products from his Egyptian channel sheet. Every sheet row for this brand is a bundle (1+1), so each card
// is the offer he actually sells, priced from the offer cost x 1.25:
// 186->232.5 (sunscreen 1+1, 2 x 60 g), 155->193.75 (berry lavender 1+1), 160->200 (the other roll-on 1+1 offers).
// The sheet repeats the Lollipop and the Lollipop+Pink Bubble offers twice with the same price, so one card each.
// The sheet's category column is unreliable for this brand (roll-ons filed under perfume / lip care / devices), so the
// cards use Deodorants for the roll-ons and Sun care for the sunscreen.
// Held: Whitening Micellar Water 5 in 1 set (500 ml + 100 ml + cotton pads) — no product image anywhere, and the sheet
// files it under أجهزة وأدوات which is not a category on the site.
const drakon = [
  ['dk-sunscreen-gel-60',"Sunscreen Gel-Cream Dry Touch SPF 50+ 1+1","2 × 60 g",237.5,'Sun care','dk-sunscreen-gel-60.webp'],
  ['dk-berry-lavender-1plus1',"Whitening Roll-On Deodorant Berry Lavender 1+1","2 × 50 ml",198.75,'Deodorants','dk-berry-lavender-1plus1.webp'],
  ['dk-fragrance-free-1plus1',"Whitening Roll-On Deodorant Fragrance Free 1+1","2 × 50 ml",205,'Deodorants','dk-fragrance-free-1plus1.webp'],
  ['dk-lollipop-1plus1',"Whitening Roll-On Deodorant Lollipop Candy 1+1","2 × 50 ml",205,'Deodorants','dk-lollipop-1plus1.webp'],
  ['dk-pink-bubble-1plus1',"Whitening Roll-On Deodorant Pink Bubble 1+1","2 × 50 ml",205,'Deodorants','dk-pink-bubble-1plus1.webp'],
  ['dk-lollipop-pink-1plus1',"Whitening Roll-On Deodorant Lollipop + Pink Bubble 1+1","2 × 50 ml",205,'Deodorants','dk-lollipop-pink-1plus1.webp'],
  ['dk-oriental-oud-1plus1',"Whitening Roll-On Deodorant Oriental Oud 1+1","2 × 50 ml",205,'Deodorants','dk-oriental-oud-1plus1.webp']
].map(([id,name,size,price,category,image])=>({id,name:'Drakon '+name,brand:'Drakon',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/drakon/'+image}));

export { drakon };
