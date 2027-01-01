// Mavala — 3 products, 1 Jan 2027, from the imported channel sheet (كل المنتجات - المستورد), sheet2.
// Price = sheet cost x 1.25: 175->218.75 (Double-Lash 10 ml), 175->218.75 (Stop 10 ml), 150->187.50 (Mavaderma 10 ml).
// The sheet repeats each product across dates; the newest dated row is the one used (Double-Lash 175 on 2026-09-07,
// Stop 175 on 2026-09-24, Mavaderma 150 on 2026-07-19). Older duplicate rows carried 150 for Double-Lash.
// Mavaderma has no size in the sheet: the pack label and the retailer listings both read 10 ml / 3 fl. oz., so it is sold as 10 ml.
// Categories: the sheet's أخرى for Double-Lash is Eye care (lash serum), أخرى for Stop and اليدين والقدمين for Mavaderma are Nail care.
// Images: Mavala's own pack shots, cut from the studio background; the mirror reflection under each bottle/box is cropped out.
const mavala = [
  ['mavala-double-lash-10ml',"Double-Lash Lash Serum","10 ml",218.75,'Eye care','mavala-double-lash-10ml.webp'],
  ['mavala-stop-10ml',"Stop Nail Biting Treatment","10 ml",218.75,'Nail care','mavala-stop-10ml.webp'],
  ['mavala-mavaderma-10ml',"Mavaderma Nourishing Massage Oil for Nails","10 ml",187.5,'Nail care','mavala-mavaderma-10ml.webp']
].map(([id,name,size,price,category,image])=>({id,name:'Mavala '+name,brand:'Mavala',brandGroup:'Imported',size,price,category,image:'/beauty/assets/mavala/'+image}));

export { mavala };
