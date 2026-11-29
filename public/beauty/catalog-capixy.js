// Capixy — official Majestic Biopharma front-pack product images. Pharmacy retail prices reviewed 2026-11-29.
const capixyRows = [
  ["capixy-anti-dandruff-shampoo", "Capixy Anti-Dandruff Hair Shampoo", "250 ml", 320, "Hair care", "cap-ad-shampoo"],
  ["capixy-anti-dandruff-conditioner", "Capixy Anti-Dandruff Hair Conditioner", "250 ml", 350, "Hair care", "cap-ad-conditioner"],
  ["capixy-anti-dandruff-serum-spray", "Capixy Anti-Dandruff Serum Spray", "120 ml", 375, "Hair care", "cap-ad-serum"],
  ["capixy-hair-fertilizer-shampoo", "Capixy Hair Fertilizer / Hair Loss Shampoo", "250 ml", 320, "Hair care", "cap-shampoo"],
  ["capixy-hair-hydrating-conditioner", "Capixy Hair Hydrating Conditioner", "250 ml", 350, "Hair care", "cap-conditioner"],
  ["capixy-hair-loss-treatment-cream", "Capixy Hair Loss Treatment Cream", "100 ml", 320, "Hair care", "cap-cream"],
  ["capixy-intense-tonic-spray", "Capixy Intense Tonic Spray", "120 ml", 700, "Hair care", "cap-intense-tonic"],
  ["capixy-anti-hair-loss-vials", "Capixy Anti-Hair Loss Vials", "10 vials", 995, "Hair care", "cap-vials"],
  ["capixy-hair-oil-elixir", "Capixy Hair Oil Elixir", "100 ml", 750, "Hair care", "cap-oil"],
  ["capixy-hair-serum", "Capixy Hair Serum", "60 ml", 475, "Hair care", "cap-serum"],
  ["capixy-lashes-serum", "Capixy Lashes Treatment Serum", "4 ml", 550, "Eye care", "cap-lash"],
  ["capixy-leave-in-heat-protection-spray", "Capixy Leave-in Heat Protection Spray", "150 ml", 350, "Hair care", "cap-leavein"],
  ["capixy-advance-repair-shampoo", "Capixy Advance Repair Shampoo", "250 ml", 320, "Hair care", "cap-ar-shampoo"],
  ["capixy-advance-repair-conditioner", "Capixy Advance Repair Conditioner", "250 ml", 350, "Hair care", "cap-ar-conditioner"],
  ["capixy-advance-repair-leave-in-mask", "Capixy Advance Repair Leave-in Hair Mask", "250 ml", 450, "Hair care", "cap-ar-mask"],
  ["capixy-hair-mask", "Capixy Hair Mask", "250 ml", 450, "Hair care", "cap-mask"]
].map(([id, name, size, price, category, image]) => ({
  id,
  name,
  brand: "Capixy",
  brandGroup: "Imported",
  size,
  price,
  category,
  // Official transparent front-pack artwork published by Majestic Biopharma.
  image: "https://www.majestic.bio/uploads/" + image + ".png"
}));

export const capixyProducts = capixyRows;
