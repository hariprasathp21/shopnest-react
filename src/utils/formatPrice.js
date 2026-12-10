// shows a number as rupees, example: 1999 -> ₹1,999
function formatPrice(amount) {
  return "₹" + amount.toLocaleString("en-IN", { maximumFractionDigits: 2 });
}

export default formatPrice;
