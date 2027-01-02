// Schick — 4 products, 1 Jan 2027, from the imported channel sheet (كل المنتجات - المستورد), sheet2. The Egyptian file lists the
// same four SKUs, so the imported rows are the ones published.
// Price = sheet cost x 1.25: 450->562.5 (both razor kits with 2 refills), 525->656.25 (both 3-piece refill packs).
// The packs carry no ml size, so the size field states the pack contents, the same way the ALICE cards do.
// The site has no shaving / hair-removal key, so all four sit in Body care (ALICE precedent).
// Images: white-background pack shots; the kit boxes and refill cartons are cut with flood_white.
const schick = [
  ['schick-intuition-lemon-berry-breeze-razor-kit',"Intuition Lemon Berry Breeze Razor","1 razor + 2 refills",567.5,'Body care','schick-intuition-lemon-berry-breeze-razor-kit.webp'],
  ['schick-intuition-lemon-berry-breeze-refills-3',"Intuition Lemon Berry Breeze Razor Blades Refills","3 refills",661.25,'Body care','schick-intuition-lemon-berry-breeze-refills-3.webp'],
  ['schick-intuition-sensitive-care-razor-kit',"Intuition Sensitive Care Razor","1 razor + 2 refills",567.5,'Body care','schick-intuition-sensitive-care-razor-kit.webp'],
  ['schick-intuition-sensitive-care-refills-3',"Intuition Sensitive Care Razor Blades Refills","3 refills",661.25,'Body care','schick-intuition-sensitive-care-refills-3.webp']
].map(([id,name,size,price,category,image])=>({id,name:'Schick '+name,brand:'Schick',brandGroup:'Imported',size,price,category,image:'/beauty/assets/schick/'+image}));

export { schick };
