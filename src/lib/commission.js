export function commissionRateBps(linePriceCents) {
  if (!Number.isSafeInteger(linePriceCents) || linePriceCents < 0) {
    throw new RangeError('linePriceCents must be a non-negative safe integer');
  }
  return linePriceCents <= 1000 ? 1000 : 1500;
}

export function calculateLineCommission(linePriceCents) {
  const rateBps = commissionRateBps(linePriceCents);
  const amount = BigInt(linePriceCents);
  const rate = BigInt(rateBps);
  // Round half up to the nearest cent using integer arithmetic only.
  const platformCommissionCents = Number((amount * rate + 5000n) / 10000n);
  return {
    linePriceCents,
    rateBps,
    platformCommissionCents,
    sellerShareCents: linePriceCents - platformCommissionCents,
  };
}

export function normalizeRoutePath(pathname) {
  const segments = String(pathname || '/').split('/').filter(Boolean);
  return segments.length ? segments.join('/') : 'home';
}
