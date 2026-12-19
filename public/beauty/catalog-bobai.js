// BOBAI — 2 products, built 2026-12-19 from the Sho3la Egyptian workbook (كل المنتجات - المصري).
// Site price = supplier cost x 1.25.
// The workbook's other 4 BOBAI rows are genuine 1+1 offers (عرض 1+1 on the channel posts) and do not go live.
// Images: /beauty/assets/bobai/ — transparent 700x900 pack shots.
const bobai = [
  ['bobai-extra-lightening-gel-sunscreen-spf50-50g',"Extra Lightening Gel Sunscreen SPF 50+","50 g",281.25,'Sun care','bobai-extra-lightening-gel-sunscreen-spf50-50g.png'],
  ['bobai-mist-spray-sunscreen-spf50-200ml',"Mist Spray Sunscreen SPF 50+","200 ml",347.5,'Sun care','bobai-mist-spray-sunscreen-spf50-200ml.png'],
].map(([id,name,size,price,category,image])=>({id,name:'BOBAI '+name,brand:'BOBAI',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/bobai/'+image}));

export { bobai };
