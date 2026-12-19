// Lattafa — 11 products, built 2026-12-19 from the Sho3la imported workbook (كل المنتجات - المستورد).
// Site price = supplier cost x 1.25. Newest dated supplier post wins per product; packaging duplicates collapse to one product.
// All 100 ml EDP. Sizes from the workbook, except Mohra Silky Rose which the workbook leaves blank and the official pack label gives as 100 ml.
// Images: /beauty/assets/lattafa/ — transparent 700x900 single-bottle pack shots.
const lattafa = [
  ['lattafa-ameerat-al-arab-eau-de-parfum-100ml',"Ameerat Al Arab Eau de Parfum","100 ml",1312.5,'Fragrance','lattafa-ameerat-al-arab-eau-de-parfum-100ml.png'],
  ['lattafa-ameerat-al-arab-prive-rose-eau-de-parfum-100ml',"Ameerat Al Arab Prive Rose Eau de Parfum","100 ml",1287.5,'Fragrance','lattafa-ameerat-al-arab-prive-rose-eau-de-parfum-100ml.png'],
  ['lattafa-angham-eau-de-parfum-100ml',"Angham Eau de Parfum","100 ml",1562.5,'Fragrance','lattafa-angham-eau-de-parfum-100ml.png'],
  ['lattafa-asad-eau-de-parfum-100ml',"Asad Eau de Parfum","100 ml",1437.5,'Fragrance','lattafa-asad-eau-de-parfum-100ml.png'],
  ['lattafa-asad-bourbon-eau-de-parfum-100ml',"Asad Bourbon Eau de Parfum","100 ml",1437.5,'Fragrance','lattafa-asad-bourbon-eau-de-parfum-100ml.png'],
  ['lattafa-asad-elixir-eau-de-parfum-100ml',"Asad Elixir Eau de Parfum","100 ml",1437.5,'Fragrance','lattafa-asad-elixir-eau-de-parfum-100ml.png'],
  ['lattafa-asad-zanzibar-eau-de-parfum-100ml',"Asad Zanzibar Eau de Parfum","100 ml",1437.5,'Fragrance','lattafa-asad-zanzibar-eau-de-parfum-100ml.png'],
  ['lattafa-khamrah-eau-de-parfum-100ml',"Khamrah Eau de Parfum","100 ml",1500,'Fragrance','lattafa-khamrah-eau-de-parfum-100ml.png'],
  ['lattafa-khamrah-qahwa-eau-de-parfum-100ml',"Khamrah Qahwa Eau de Parfum","100 ml",1500,'Fragrance','lattafa-khamrah-qahwa-eau-de-parfum-100ml.png'],
  ['lattafa-mohra-silky-rose-eau-de-parfum-100ml',"Mohra Silky Rose Eau de Parfum","100 ml",1400,'Fragrance','lattafa-mohra-silky-rose-eau-de-parfum-100ml.png'],
  ['lattafa-yara-eau-de-parfum-100ml',"Yara Eau de Parfum","100 ml",1625,'Fragrance','lattafa-yara-eau-de-parfum-100ml.png'],
].map(([id,name,size,price,category,image])=>({id,name:'Lattafa '+name,brand:'Lattafa',brandGroup:'Imported',size,price,category,image:'/beauty/assets/lattafa/'+image}));

export { lattafa };
