// Keep catalog records and assets available for future reactivation.
const hiddenProductIds = new Set([
  'czinc', 'c-zinc', 'carnitine', 'l-carnitine', 'b-complex', 'milga',
]);

export const isPublicProduct = id => !hiddenProductIds.has(String(id ?? '').trim().toLowerCase());
