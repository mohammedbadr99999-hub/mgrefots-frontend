// Bubblzz — 11 products, from the Sho3la Egypt channel posts of 18 Oct and 6 Dec 2026.
// Site price = supplier cost x 1.25 (212 -> 265, 242 -> 302.5, 220 -> 275).
// brandGroup is Egyptian: the products come from the Egypt channel.
// Sizes are the ones in the channel posts and on the packs: lotions 150 ml, scrubs 250 g, leave-in 350 ml.
// Images: official packshots from the brand's own store bubblzzeg.com, cut out on transparency, 1000x1200 webp,
// product filling ~84% of the canvas height (the same standard as the rest of the site).
const bubblzz = [
  ['bubblzz-body-lotion-white-musk',"Ultra Rich Body Lotion – White Musk","150 ml",265,'Body care','bubblzz-body-lotion-white-musk.webp'],
  ['bubblzz-body-lotion-berrylicious',"Ultra Rich Body Lotion – Berrylicious","150 ml",265,'Body care','bubblzz-body-lotion-berrylicious.webp'],
  ['bubblzz-body-lotion-coconut',"Ultra Rich Body Lotion – Coconut","150 ml",265,'Body care','bubblzz-body-lotion-coconut.webp'],
  ['bubblzz-body-lotion-bubblegum',"Ultra Rich Body Lotion – Bubblegum","150 ml",265,'Body care','bubblzz-body-lotion-bubblegum.webp'],
  ['bubblzz-body-lotion-vanilla',"Ultra Rich Body Lotion – Vanilla","150 ml",265,'Body care','bubblzz-body-lotion-vanilla.webp'],
  ['bubblzz-body-lotion-strawberries-cream',"Ultra Rich Body Lotion – Strawberries & Cream","150 ml",265,'Body care','bubblzz-body-lotion-strawberries-cream.webp'],
  ['bubblzz-sugarwhip-shea-body-scrub-berrylicious',"Sugarwhip & Shea Body Scrub – Berrylicious","250 g",302.5,'Body care','bubblzz-sugarwhip-shea-body-scrub-berrylicious.webp'],
  ['bubblzz-sugarwhip-shea-body-scrub-bubblegum',"Sugarwhip & Shea Body Scrub – Bubblegum","250 g",302.5,'Body care','bubblzz-sugarwhip-shea-body-scrub-bubblegum.webp'],
  ['bubblzz-sugarwhip-shea-body-scrub-cupcake',"Sugarwhip & Shea Body Scrub – Cupcake","250 g",302.5,'Body care','bubblzz-sugarwhip-shea-body-scrub-cupcake.webp'],
  ['bubblzz-sugarwhip-shea-body-scrub-vanilla-frosting',"Sugarwhip & Shea Body Scrub – Vanilla Frosting","250 g",302.5,'Body care','bubblzz-sugarwhip-shea-body-scrub-vanilla-frosting.webp'],
  ['bubblzz-leave-in-cream-shea-avocado',"Leave-In Cream with Shea Butter & Avocado Oil","350 ml",275,'Hair care','bubblzz-leave-in-cream-shea-avocado.webp']
].map(([id,name,size,price,category,image])=>({id,name:'Bubblzz '+name,brand:'Bubblzz',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/bubblzz/'+image}));

export { bubblzz };
