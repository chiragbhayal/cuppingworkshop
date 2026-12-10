/** Check server-priced rupees and gateway paise before opening checkout. */
export function verifyCheckoutAmount(order, displayedTotal) {
  const paise = Math.round(displayedTotal * 100);
  if (
    !Number.isSafeInteger(paise) || paise <= 0 ||
    order?.amount !== displayedTotal ||
    order?.razorpay?.amount !== paise ||
    order?.razorpay?.currency !== 'INR'
  ) {
    throw new Error('The payment amount does not match your booking total. Please try again or contact our team before paying.');
  }
}
