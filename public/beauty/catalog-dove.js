// Dove - 44 products, built 2026-12-18 from the two supplier workbooks (Dove.xlsx, Egyptian
// channel, 17 rows; Dove (1).xlsx, imported channel, 43 rows). 60 rows -> 47 unique products
// after merging repeats and size-less duplicates; 44 are published here and three are held
// back for lack of a matching packshot (see the workbook notes sheet).
// brandGroup follows the user's channel rule: a product listed in the Egyptian channel is
// Egyptian, one listed in the imported channel is imported. Rows that appear in both channels
// were merged and take the channel of the newest price row.
// Site price = supplier cost x 1.25. Images: official Dove packshots from the brand's store
// listings (Noon Egypt and Jumia Egypt), cut to a 700x900 transparent canvas, at /beauty/assets/dove/.
const dove = [
  ['dove-beauty-cream-bar',"Beauty Cream Bar","100 g",57.5,'Body care','Egyptian','dove-beauty-cream-bar.webp'],
  ['dove-pink-beauty-cream-bar',"Pink Beauty Cream Bar","100 g",57.5,'Body care','Egyptian','dove-pink-beauty-cream-bar.webp'],
  ['dove-relaxing-lavender-oil-chamomile-beauty-bar',"Relaxing Lavender Oil & Chamomile Beauty Bar","100 g",57.5,'Body care','Egyptian','dove-relaxing-lavender-oil-chamomile-beauty-bar.webp'],
  ['dove-reviving-pomegranate-lemon-verbena-beauty-bar',"Reviving Pomegranate & Lemon Verbena Beauty Bar","100 g",57.5,'Body care','Egyptian','dove-reviving-pomegranate-lemon-verbena-beauty-bar.webp'],
  ['dove-deeply-nourishing-body-wash',"Deeply Nourishing Body Wash","",132.88,'Body care','Egyptian','dove-deeply-nourishing-body-wash.webp'],
  ['dove-nourishing-secrets-invigorating-ritual-body-wash',"Nourishing Secrets Invigorating Ritual Body Wash","",132.88,'Body care','Egyptian','dove-nourishing-secrets-invigorating-ritual-body-wash.webp'],
  ['dove-refreshing-cucumber-green-tea-shower-gel',"Refreshing Cucumber & Green Tea Shower Gel","",336.25,'Body care','Egyptian','dove-refreshing-cucumber-green-tea-shower-gel.webp'],
  ['dove-intensive-repair-shampoo-180ml',"Intensive Repair Shampoo","180 ml",101.25,'Hair care','Egyptian','dove-intensive-repair-shampoo-180ml.webp'],
  ['dove-intensive-repair-shampoo-350ml',"Intensive Repair Shampoo","350 ml",156.25,'Hair care','Egyptian','dove-intensive-repair-shampoo-350ml.webp'],
  ['dove-go-fresh-apple-white-tea-anti-perspirant-spray-250ml',"Go Fresh Apple & White Tea Anti-Perspirant Spray","250 ml",280,'Deodorants','Egyptian','dove-go-fresh-apple-white-tea-anti-perspirant-spray-250ml.webp'],
  ['dove-go-fresh-pear-aloe-vera-anti-perspirant-spray-250ml',"Go Fresh Pear & Aloe Vera Anti-Perspirant Spray","250 ml",280,'Deodorants','Egyptian','dove-go-fresh-pear-aloe-vera-anti-perspirant-spray-250ml.webp'],
  ['dove-go-fresh-pomegranate-lemon-verbena-anti-perspirant-spray-250ml',"Go Fresh Pomegranate & Lemon Verbena Anti-Perspirant Spray","250 ml",280,'Deodorants','Egyptian','dove-go-fresh-pomegranate-lemon-verbena-anti-perspirant-spray-250ml.webp'],
  ['dove-original-anti-perspirant-deodorant-spray-250ml',"Original Anti-Perspirant Deodorant Spray","250 ml",280,'Deodorants','Egyptian','dove-original-anti-perspirant-deodorant-spray-250ml.webp'],
  ['dove-radiant-care-deodorant-serum-even-tone-dark-marks',"Radiant + Care Deodorant Serum Even Tone + Dark Marks Reducer (3% Niacinamide + 10x Vitamin C & E)","",380,'Deodorants','Egyptian','dove-radiant-care-deodorant-serum-even-tone-dark-marks.webp'],
  ['dove-radiant-care-deodorant-serum-even-tone-deep-renew',"Radiant + Care Deodorant Serum Even Tone + Deep Renew (3% Niacinamide + 10x Collagen)","",380,'Deodorants','Egyptian','dove-radiant-care-deodorant-serum-even-tone-deep-renew.webp'],
  ['dove-body-love-care-radiant-glow-body-lotion-400ml',"Body Love Care + Radiant Glow Body Lotion","400 ml",255,'Body care','Imported','dove-body-love-care-radiant-glow-body-lotion-400ml.webp'],
  ['dove-body-love-essential-care-body-lotion-400ml',"Body Love Essential Care Body Lotion","400 ml",255,'Body care','Imported','dove-body-love-essential-care-body-lotion-400ml.webp'],
  ['dove-body-love-glowing-care-body-lotion-400ml',"Body Love Glowing Care Body Lotion","400 ml",255,'Body care','Imported','dove-body-love-glowing-care-body-lotion-400ml.webp'],
  ['dove-body-love-invigorating-care-body-lotion-400ml',"Body Love Invigorating Care Body Lotion","400 ml",255,'Body care','Imported','dove-body-love-invigorating-care-body-lotion-400ml.webp'],
  ['dove-body-love-intensive-cream',"Body Love Intensive Cream","",155,'Body care','Imported','dove-body-love-intensive-cream.webp'],
  ['dove-deeply-nourishing-body-wash-500ml',"Deeply Nourishing Body Wash","500 ml",348.75,'Body care','Imported','dove-deeply-nourishing-body-wash-500ml.webp'],
  ['dove-exfoliating-body-polish-brown-sugar-coconut-butter-298g',"Exfoliating Body Polish Brown Sugar & Coconut Butter","298 g",567.5,'Scrubs','Imported','dove-exfoliating-body-polish-brown-sugar-coconut-butter-298g.webp'],
  ['dove-exfoliating-body-polish-crushed-lavender-coconut-milk-298g',"Exfoliating Body Polish Crushed Lavender & Coconut Milk","298 g",567.5,'Scrubs','Imported','dove-exfoliating-body-polish-crushed-lavender-coconut-milk-298g.webp'],
  ['dove-exfoliating-body-polish-crushed-macadamia-rice-milk-298g',"Exfoliating Body Polish Crushed Macadamia & Rice Milk","298 g",567.5,'Scrubs','Imported','dove-exfoliating-body-polish-crushed-macadamia-rice-milk-298g.webp'],
  ['dove-exfoliating-body-polish-pomegranate-seeds-shea-butter-298g',"Exfoliating Body Polish Pomegranate Seeds & Shea Butter","298 g",567.5,'Scrubs','Imported','dove-exfoliating-body-polish-pomegranate-seeds-shea-butter-298g.webp'],
  ['dove-go-fresh-cucumber-green-tea-anti-perspirant-stick-40ml',"Go Fresh Cucumber & Green Tea Anti-Perspirant Stick","40 ml",248.75,'Deodorants','Imported','dove-go-fresh-cucumber-green-tea-anti-perspirant-stick-40ml.webp'],
  ['dove-go-fresh-fresh-touch-cucumber-green-tea-body-wash-550ml',"Go Fresh Fresh Touch Cucumber & Green Tea Body Wash","550 ml",392.5,'Body care','Imported','dove-go-fresh-fresh-touch-cucumber-green-tea-body-wash-550ml.webp'],
  ['dove-go-fresh-pear-aloe-vera-anti-perspirant-stick-40ml',"Go Fresh Pear & Aloe Vera Anti-Perspirant Stick","40 ml",248.75,'Deodorants','Imported','dove-go-fresh-pear-aloe-vera-anti-perspirant-stick-40ml.webp'],
  ['dove-go-fresh-revive-pomegranate-lemon-verbena-body-wash-550ml',"Go Fresh Revive Pomegranate & Lemon Verbena Body Wash","550 ml",392.5,'Body care','Imported','dove-go-fresh-revive-pomegranate-lemon-verbena-body-wash-550ml.webp'],
  ['dove-invisible-dry-anti-perspirant-stick-40g',"Invisible Dry Anti-Perspirant Stick","40 g",248.75,'Deodorants','Imported','dove-invisible-dry-anti-perspirant-stick-40g.webp'],
  ['dove-men-care-elements-minerals-sage-anti-perspirant-spray',"Men+Care Elements Minerals + Sage Anti-Perspirant Spray","",286.25,'Deodorants','Imported','dove-men-care-elements-minerals-sage-anti-perspirant-spray.webp'],
  ['dove-men-care-sport-active-fresh-anti-perspirant-spray',"Men+Care Sport Active+Fresh Anti-Perspirant Spray","",286.25,'Deodorants','Imported','dove-men-care-sport-active-fresh-anti-perspirant-spray.webp'],
  ['dove-nourishing-secrets-glowing-ritual-body-wash-500ml',"Nourishing Secrets Glowing Ritual Body Wash","500 ml",348.75,'Body care','Imported','dove-nourishing-secrets-glowing-ritual-body-wash-500ml.webp'],
  ['dove-nourishing-secrets-restoring-ritual-anti-perspirant-spray',"Nourishing Secrets Restoring Ritual Anti-Perspirant Spray","",286.25,'Deodorants','Imported','dove-nourishing-secrets-restoring-ritual-anti-perspirant-spray.webp'],
  ['dove-original-anti-perspirant-stick-40ml',"Original Anti-Perspirant Stick","40 ml",205,'Deodorants','Imported','dove-original-anti-perspirant-stick-40ml.webp'],
  ['dove-original-roll-on-50ml',"Original Roll-On","50 ml",248.75,'Deodorants','Imported','dove-original-roll-on-50ml.webp'],
  ['dove-powder-soft-anti-perspirant-stick-40ml',"Powder Soft Anti-Perspirant Stick","40 ml",248.75,'Deodorants','Imported','dove-powder-soft-anti-perspirant-stick-40ml.webp'],
  ['dove-pure-sensitive-anti-perspirant-stick-40ml',"Pure Sensitive Anti-Perspirant Stick","40 ml",248.75,'Deodorants','Imported','dove-pure-sensitive-anti-perspirant-stick-40ml.webp'],
  ['dove-purely-pampering-shea-butter-warm-vanilla-body-wash-500ml',"Purely Pampering Shea Butter & Warm Vanilla Body Wash","500 ml",348.75,'Body care','Imported','dove-purely-pampering-shea-butter-warm-vanilla-body-wash-500ml.webp'],
  ['dove-radiant-care-night-repair-deodorant-serum',"Radiant + Care Night Repair Deodorant Serum","",380,'Deodorants','Imported','dove-radiant-care-night-repair-deodorant-serum.webp'],
  ['dove-reviving-pomegranate-hibiscus-tea-shower-gel-500ml',"Reviving Pomegranate & Hibiscus Tea Shower Gel","500 ml",348.75,'Body care','Imported','dove-reviving-pomegranate-hibiscus-tea-shower-gel-500ml.webp'],
  ['dove-sensitive-skin-nourishing-body-wash-550ml',"Sensitive Skin Nourishing Body Wash","550 ml",392.5,'Body care','Imported','dove-sensitive-skin-nourishing-body-wash-550ml.webp'],
  ['dove-silk-dry-anti-perspirant-stick-40ml',"Silk Dry Anti-Perspirant Stick","40 ml",248.75,'Deodorants','Imported','dove-silk-dry-anti-perspirant-stick-40ml.webp'],
  ['dove-silky-nourishment-body-cream',"Silky Nourishment Body Cream","300 ml",523.75,'Body care','Imported','dove-silky-nourishment-body-cream.webp'],
  ['dove-natural-touch-dead-sea-minerals-stick',"Natural Touch Dead Sea Minerals Antiperspirant Stick","40 ml",243.75,'Deodorants','Imported','dove-natural-touch-dead-sea-minerals-stick-v2.webp'],
].map(([id,name,size,price,category,brandGroup,image])=>({id,name:'Dove '+name,brand:'Dove',brandGroup,size,price,category,image:'/beauty/assets/dove/'+image}));

export { dove };
