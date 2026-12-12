// A manually entered mobile-money reference is not proof of settlement.
export function initialPaymentStatus(fee: number, insurance: boolean): 'paid' | 'pending' {
  return fee <= 0 && !insurance ? 'paid' : 'pending';
}