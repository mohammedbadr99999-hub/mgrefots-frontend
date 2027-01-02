// Twist & Go — 9 distinct products. The owner's sheet has 19 Twist rows, but they are the same products
// reposted at different dates: the mask appears at 115 and 120, the 250 ml lotion at 240.5 and 245,
// the shampoo at 101, 106 and 107, and the lotions were reposted in Arabic on 7 Nov at new prices.
// Newest channel price is used for each product. Site price = cost x 1.25:
// 240 -> 300, 120 -> 150, 122 -> 152.5, 206 -> 257.5, 195 -> 243.75, 106 -> 132.5, 115 -> 143.75,
// 199 -> 248.75, 159 -> 198.75.
// The hair lotion is sold as 250 ml: the brand's own store product is 250 ml and two channel posts say 250 ml,
// so the single Arabic post that says 200 ml was read as a typo for the same bottle.
// Images: official packshots from twistandgo.net. The photos carry a soft drop shadow baked in; the -v2 cutouts
// were rebuilt with a segmentation model (rembg/u2net) that drops the shadow, then placed at 84% fill on the canvas.
const twist = [
  ['twist-hair-lotion-250',"Hair Lotion Anti Hair Fall","250 ml",305,'Hair care','twist-hair-lotion-250-v2.webp'],
  ['twist-hair-mask-250',"Hair Mask Intensely Smooth Extra Strength","250 g",155,'Hair care','twist-hair-mask-250-v2.webp'],
  ['twist-hair-serum-dry-touch-60',"Hair Serum Dry Touch","60 ml",157.5,'Hair care','twist-hair-serum-dry-touch-60-v2.webp'],
  ['twist-hair-intensive-lotion-125',"Hair Intensive Lotion","125 ml",262.5,'Hair care','twist-hair-intensive-lotion-125-v2.webp'],
  ['twist-anti-hair-loss-lotion-100',"Anti-Hair Loss Condensed Lotion","100 ml",248.75,'Hair care','twist-anti-hair-loss-lotion-100-v2.webp'],
  ['twist-volumizing-shampoo-250',"Hair Volumizing Shampoo Moisture Rich","250 g",137.5,'Hair care','twist-volumizing-shampoo-250-v2.webp'],
  ['twist-whipped-cream-leave-in-250',"Whipped Cream Leave In Intensely Repairing","250 ml",148.75,'Hair care','twist-whipped-cream-leave-in-250-v2.webp'],
  ['twist-intense-scalp-activator-30',"Intense Scalp Activator X3 Effect","30 ml",253.75,'Hair care','twist-intense-scalp-activator-30-v2.webp'],
  ['twist-organic-oils-100',"Organic Oils for Hair Growth & Volume","100 ml",203.75,'Hair care','twist-organic-oils-100-v2.webp']
].map(([id,name,size,price,category,image])=>({id,name:'Twist & Go '+name,brand:'Twist & Go',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/twist/'+image}));

export { twist };
