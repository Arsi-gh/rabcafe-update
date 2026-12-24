const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

// Converts every latin digit of a number/string to its Persian counterpart,
// exactly like the original menu page does for prices.
export function toPersianDigits(value) {
  return value.toString().replace(/\d/g, (digit) => persianDigits[parseInt(digit, 10)]);
}
