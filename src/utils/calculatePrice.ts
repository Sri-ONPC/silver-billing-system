export const calculatePrice = (weight: number, silverRate: number, makingCharges: number): number => {
  return (weight * silverRate) + makingCharges;
};

export const calculateTotals = (cart: any[], silverRate: number) => {
  const subtotal = cart.reduce(
    (sum, item) => sum + calculatePrice(item.weight, silverRate, item.makingCharges) * item.quantity,
    0
  );
  const gst = subtotal * 0.03;
  const total = subtotal + gst;
  return { subtotal, gst, total };
};