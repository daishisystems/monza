/** All money is handled as integer pence to avoid floating-point errors. */

export function formatMoney(pence: number): string {
  const sign = pence < 0 ? "−" : "";
  const abs = Math.abs(pence);
  const pounds = Math.floor(abs / 100);
  const rest = String(abs % 100).padStart(2, "0");
  return `${sign}£${pounds}.${rest}`;
}

/** "+£25.50" / "−£9.20" — for transaction amounts. */
export function formatSigned(pence: number): string {
  return pence >= 0 ? `+${formatMoney(pence)}` : formatMoney(pence);
}
