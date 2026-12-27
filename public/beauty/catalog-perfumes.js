// Perfumes, musks, body mists, powders and gift sets - added 2026-12-27.
// Source: the owner's supplier photo set (Drive folder perfumes) + his price list. Prices are his exact EGP prices; no markup.
// Images: /beauty/assets/perfumes/<slug>.png - transparent 1000x1200 pack shots cut from his own photos.
const perfumeRows = [
  ["lattafa-i-am-white-poudree-eau-de-parfum-100ml","Lattafa I Am White Poudrée Eau de Parfum","100 ml",885,"Fragrance","Lattafa","Imported"],
  ["lattafa-yara-elixir-eau-de-parfum-100ml","Lattafa Yara Elixir Eau de Parfum","100 ml",1100,"Fragrance","Lattafa","Imported"],
  ["lattafa-oud-mood-eau-de-parfum-100ml","Lattafa Oud Mood Eau de Parfum","100 ml",980,"Fragrance","Lattafa","Imported"],
  ["rose-berry-lebir-rose-dusting-powder-200g","Rose Berry Lebir Rose Dusting Powder","200 g",410,"Body care","Rose Berry","Imported"],
  ["rose-berry-coco-rose-dusting-powder","Rose Berry Coco Rose Dusting Powder for the Body","",410,"Body care","Rose Berry","Imported"],
  ["rose-berry-coco-rose-body-essence-oil","Rose Berry Coco Rose Body Essence Oil","",339,"Body care","Rose Berry","Imported"],
  ["rose-berry-miss-rose-body-essence-oil","Rose Berry Miss Rose Body Essence Oil","",339,"Body care","Rose Berry","Imported"],
  ["rose-berry-dubai-body-essence-oil","Rose Berry Dubai Body Essence Oil","",339,"Body care","Rose Berry","Imported"],
  ["rose-berry-black-rose-body-essence-oil","Rose Berry Black Rose Body Essence Oil","",339,"Body care","Rose Berry","Imported"],
  ["ibraq-musk-eau-de-parfum-collection","IBRAQ Musk Eau de Parfum Collection Set","",1380,"Sets","IBRAQ","Imported"],
  ["al-rehab-black-force","Al Rehab Black Force","",199,"Fragrance","Al Rehab","Imported"],
  ["al-rehab-bleu-de-alrehab","Al Rehab Bleu de Alrehab","",199,"Fragrance","Al Rehab","Imported"],
  ["al-rehab-caramello","Al Rehab Caramello","",199,"Fragrance","Al Rehab","Imported"],
  ["al-rehab-randa","Al Rehab Randa","",199,"Fragrance","Al Rehab","Imported"],
  ["al-rehab-pretty-pink","Al Rehab Pretty Pink","",199,"Fragrance","Al Rehab","Imported"],
  ["al-rehab-bakhoor-al-saudia","Al Rehab Bakhoor Al Saudia","",199,"Fragrance","Al Rehab","Imported"],
  ["al-rehab-pink-lady","Al Rehab Pink Lady","",199,"Fragrance","Al Rehab","Imported"],
  ["al-rehab-elara","Al Rehab Elara","",199,"Fragrance","Al Rehab","Imported"],
  ["al-rehab-elena","Al Rehab Elena","",199,"Fragrance","Al Rehab","Imported"],
  ["al-rehab-rooh-hayati","Al Rehab Rooh Hayati","",199,"Fragrance","Al Rehab","Imported"],
  ["al-rehab-choco-musk","Al Rehab Choco Musk","",199,"Fragrance","Al Rehab","Imported"],
  ["al-rehab-almaqam-oud","Al Rehab Almaqam Oud","",199,"Fragrance","Al Rehab","Imported"],
  ["al-rehab-sabaya","Al Rehab Sabaya","",199,"Fragrance","Al Rehab","Imported"],
  ["al-rehab-almassa-alhamra","Al Rehab Almassa Alhamra","",199,"Fragrance","Al Rehab","Imported"],
  ["al-rehab-soft","Al Rehab Soft","",199,"Fragrance","Al Rehab","Imported"],
  ["al-rehab-aroosah","Al Rehab Aroosah","",199,"Fragrance","Al Rehab","Imported"],
  ["al-rehab-london-girl","Al Rehab London Girl","",199,"Fragrance","Al Rehab","Imported"],
  ["al-rehab-diala","Al Rehab Diala","",199,"Fragrance","Al Rehab","Imported"],
  ["al-rehab-red-rose","Al Rehab Red Rose","",199,"Fragrance","Al Rehab","Imported"],
  ["match-musk-lorenzo","MATCH Musk Lorenzo EDP","",390,"Fragrance","MATCH","Imported"],
  ["match-musk-scand","MATCH Musk Scand EDP","",390,"Fragrance","MATCH","Imported"],
  ["match-musk-dvine","MATCH Musk Dvine EDP","",390,"Fragrance","MATCH","Imported"],
  ["match-musk-lina","MATCH Musk Lina EDP","",390,"Fragrance","MATCH","Imported"],
  ["match-musk-rouge","MATCH Musk Rouge EDP","",390,"Fragrance","MATCH","Imported"],
  ["match-musk-grees","MATCH Musk Grees EDP","",390,"Fragrance","MATCH","Imported"],
  ["match-musk-number-5","MATCH Musk Number 5 EDP","",390,"Fragrance","MATCH","Imported"],
  ["match-musk-pora","MATCH Musk Pora EDP","",390,"Fragrance","MATCH","Imported"],
  ["match-collection-gift-box","MATCH Collection Gift Box — 9 mini bottles","9 pieces",3910,"Sets","MATCH","Imported"],
];

const perfumes = perfumeRows.map(([id, name, size, price, category, brand, brandGroup]) => ({
  id, name, brand, brandGroup, size, price, category,
  image: '/beauty/assets/perfumes/' + id + '.png'
}));

export { perfumes };
