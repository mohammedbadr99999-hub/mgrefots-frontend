// BOBAI — 11 products, built 2026-12-19 from the Sho3la Egyptian workbook (كل المنتجات - المصري) plus the brand's
// Egyptian retail range. BOBAI is a Parkville Pharma sun-care line; the workbook only carried 6 rows.
// Prices: the two workbook singles keep the site rule (supplier cost x 1.25); the rest are the single-unit Egyptian
// retail price, taken from the retailer named in each comment, because the workbook had no single-unit cost for them.
// Images: /beauty/assets/bobai/ — transparent 700x900 pack shots.
const bobai = [
  ['bobai-extra-lightening-gel-sunscreen-spf50-50g',"Extra Lightening Gel Sunscreen SPF 50+","50 g",281.25,'Sun care','bobai-extra-lightening-gel-sunscreen-spf50-50g.png'],           // workbook 225 x 1.25
  ['bobai-mist-spray-sunscreen-spf50-200ml',"Mist Spray Sunscreen SPF 50+","200 ml",347.5,'Sun care','bobai-mist-spray-sunscreen-spf50-200ml.png'],                                    // workbook 278 x 1.25
  ['bobai-crystal-clear-gel-sunscreen-spf50-50g',"Crystal Clear Gel Sunscreen SPF 50+","50 g",299,'Sun care','bobai-crystal-clear-gel-sunscreen-spf50-50g.png'],                        // noon Egypt
  ['bobai-hydrocare-anti-shine-sunscreen-gel-spf50-60g',"Hydrocare Anti-Shine Sunscreen Gel SPF 50+","60 g",295,'Sun care','bobai-hydrocare-anti-shine-sunscreen-gel-spf50-60g.png'],                        // Sira Beauty / Pharmacy Ramadan
  ['bobai-hydrocare-tinted-anti-shine-gel-spf50-50g',"Hydrocare Tinted Anti-Shine Sunscreen Gel SPF 50+","50 g",295,'Sun care','bobai-hydrocare-tinted-anti-shine-gel-spf50-50g.png'],  // Sira Beauty
  ['bobai-thermal-water-spray-120ml',"Thermal Water Spray","120 ml",250,'Skin care','bobai-thermal-water-spray-120ml.png'],                                                            // Bloom Pharmacy
  ['bobai-oil-defense-fluid-spf50-75ml',"Oil Defense Fluid Sunscreen SPF 50","75 ml",375,'Sun care','bobai-oil-defense-fluid-spf50-75ml.png'],                                          // El Hady Pharmacy
  ['bobai-sport-water-resistant-sunscreen-spray-spf50-200ml',"Sport Water-Resistant Sunscreen Spray SPF 50+","200 ml",385,'Sun care','bobai-sport-water-resistant-sunscreen-spray-spf50-200ml.png'], // El Hady Pharmacy
  ['bobai-kids-sunscreen-lotion-spf30-200ml',"Kids Sunscreen Lotion SPF 30","200 ml",250,'Sun care','bobai-kids-sunscreen-lotion-spf30-200ml.png'],                                    // Sira Beauty
  ['bobai-after-sun-gel-aloe-vera-200g',"After Sun Gel with Aloe Vera","200 g",250,'Sun care','bobai-after-sun-gel-aloe-vera-200g.png'],                                                // Bloom Pharmacy
  ['bobai-tanning-oil-220ml',"Tanning Oil","220 ml",270,'Sun care','bobai-tanning-oil-220ml.png'],                                                                                     // Bloom Pharmacy
  ['bobai-tanning-gel-carrot-extract-300g',"Tanning Gel with Carrot Extract","300 g",390,'Sun care','bobai-tanning-gel-carrot-extract-300g.png'],                                                                   // Be Diva / Bloom
  ['bobai-sunscreen-lip-protectant-spf50',"Sunscreen Lip Protectant SPF 50+","1 pc",140,'Sun care','bobai-sunscreen-lip-protectant-spf50.png'],                                        // E Parkville
].map(([id,name,size,price,category,image])=>({id,name:'BOBAI '+name,brand:'BOBAI',brandGroup:'Egyptian',size,price,category,image:'/beauty/assets/bobai/'+image}));

export { bobai };
