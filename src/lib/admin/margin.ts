export function margin(price: number, cost?: number) {
  if (!cost || price <= 0) return "n/a";
  const m = ((price - cost) / price) * 100;
  return `${m.toFixed(1)}% (THB ${(price - cost).toLocaleString("en-US")})`;
}
