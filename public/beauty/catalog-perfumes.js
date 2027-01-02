// Perfumes, musks, body mists, powders and gift sets - added 2026-12-27.
// Source: the owner's supplier photo set (Drive folder perfumes) + his price list. Prices are his exact EGP prices; no markup.
// Images: /beauty/assets/perfumes/<slug>.png - transparent 1000x1200 pack shots cut from his own photos.
const perfumeRows = [
  ["lattafa-i-am-white-poudree-eau-de-parfum-100ml","Lattafa I Am White Poudrée Eau de Parfum","100 ml",890,"Fragrance","Lattafa","Imported"],
  ["lattafa-yara-elixir-eau-de-parfum-100ml","Lattafa Yara Elixir Eau de Parfum","100 ml",1105,"Fragrance","Lattafa","Imported"],
  ["lattafa-oud-mood-eau-de-parfum-100ml","Lattafa Oud Mood Eau de Parfum","100 ml",985,"Fragrance","Lattafa","Imported"],
  ["rose-berry-lebir-rose-dusting-powder-200g","Rose Berry Lebir Rose Dusting Powder","200 g",415,"Body care","Rose Berry","Imported"],
  ["rose-berry-coco-rose-dusting-powder","Rose Berry Coco Rose Dusting Powder for the Body","",415,"Body care","Rose Berry","Imported"],
  ["rose-berry-coco-rose-body-essence-oil","Rose Berry Coco Rose Body Essence Oil","",344,"Body care","Rose Berry","Imported"],
  ["rose-berry-miss-rose-body-essence-oil","Rose Berry Miss Rose Body Essence Oil","",344,"Body care","Rose Berry","Imported"],
  ["rose-berry-dubai-body-essence-oil","Rose Berry Dubai Body Essence Oil","",344,"Body care","Rose Berry","Imported"],
  ["rose-berry-black-rose-body-essence-oil","Rose Berry Black Rose Body Essence Oil","",344,"Body care","Rose Berry","Imported"],
  ["ibraq-musk-eau-de-parfum-collection","IBRAQ Musk Eau de Parfum Collection Set","",1385,"Sets","IBRAQ","Imported"],
  ["al-rehab-black-force","Al Rehab Black Force","",204,"Fragrance","Al Rehab","Imported"],
  ["al-rehab-bleu-de-alrehab","Al Rehab Bleu de Alrehab","",204,"Fragrance","Al Rehab","Imported"],
  ["al-rehab-caramello","Al Rehab Caramello","",204,"Fragrance","Al Rehab","Imported"],
  ["al-rehab-randa","Al Rehab Randa","",204,"Fragrance","Al Rehab","Imported"],
  ["al-rehab-pretty-pink","Al Rehab Pretty Pink","",204,"Fragrance","Al Rehab","Imported"],
  ["al-rehab-bakhoor-al-saudia","Al Rehab Bakhoor Al Saudia","",204,"Fragrance","Al Rehab","Imported"],
  ["al-rehab-pink-lady","Al Rehab Pink Lady","",204,"Fragrance","Al Rehab","Imported"],
  ["al-rehab-elara","Al Rehab Elara","",204,"Fragrance","Al Rehab","Imported"],
  ["al-rehab-elena","Al Rehab Elena","",204,"Fragrance","Al Rehab","Imported"],
  ["al-rehab-rooh-hayati","Al Rehab Rooh Hayati","",204,"Fragrance","Al Rehab","Imported"],
  ["al-rehab-choco-musk","Al Rehab Choco Musk","",204,"Fragrance","Al Rehab","Imported"],
  ["al-rehab-almaqam-oud","Al Rehab Almaqam Oud","",204,"Fragrance","Al Rehab","Imported"],
  ["al-rehab-sabaya","Al Rehab Sabaya","",204,"Fragrance","Al Rehab","Imported"],
  ["al-rehab-almassa-alhamra","Al Rehab Almassa Alhamra","",204,"Fragrance","Al Rehab","Imported"],
  ["al-rehab-soft","Al Rehab Soft","",204,"Fragrance","Al Rehab","Imported"],
  ["al-rehab-aroosah","Al Rehab Aroosah","",204,"Fragrance","Al Rehab","Imported"],
  ["al-rehab-london-girl","Al Rehab London Girl","",204,"Fragrance","Al Rehab","Imported"],
  ["al-rehab-diala","Al Rehab Diala","",204,"Fragrance","Al Rehab","Imported"],
  ["al-rehab-red-rose","Al Rehab Red Rose","",204,"Fragrance","Al Rehab","Imported"],
  ["match-musk-lorenzo","MATCH Musk Lorenzo EDP","",395,"Fragrance","MATCH","Imported"],
  ["match-musk-scand","MATCH Musk Scand EDP","",395,"Fragrance","MATCH","Imported"],
  ["match-musk-dvine","MATCH Musk Dvine EDP","",395,"Fragrance","MATCH","Imported"],
  ["match-musk-lina","MATCH Musk Lina EDP","",395,"Fragrance","MATCH","Imported"],
  ["match-musk-rouge","MATCH Musk Rouge EDP","",395,"Fragrance","MATCH","Imported"],
  ["match-musk-grees","MATCH Musk Grees EDP","",395,"Fragrance","MATCH","Imported"],
  ["match-musk-number-5","MATCH Musk Number 5 EDP","",395,"Fragrance","MATCH","Imported"],
  ["match-musk-pora","MATCH Musk Pora EDP","",395,"Fragrance","MATCH","Imported"],
  ["match-collection-gift-box","MATCH Collection Gift Box — 9 mini bottles","9 pieces",3915,"Sets","MATCH","Imported"],
];

const perfumes = perfumeRows.map(([id, name, size, price, category, brand, brandGroup]) => ({
  id, name, brand, brandGroup, size, price, category,
  image: '/beauty/assets/perfumes/' + id + '.png'
}));

export { perfumes };
