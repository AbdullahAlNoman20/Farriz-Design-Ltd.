// FILE: src/Components/utils/words.js   amount in words (English) for invoices / vouchers / payslips
const ones = [
  "",
  "One",
  "Two",
  "Three",
  "Four",
  "Five",
  "Six",
  "Seven",
  "Eight",
  "Nine",
  "Ten",
  "Eleven",
  "Twelve",
  "Thirteen",
  "Fourteen",
  "Fifteen",
  "Sixteen",
  "Seventeen",
  "Eighteen",
  "Nineteen",
];
const tens = [
  "",
  "",
  "Twenty",
  "Thirty",
  "Forty",
  "Fifty",
  "Sixty",
  "Seventy",
  "Eighty",
  "Ninety",
];
const chunk = (n) =>
  n < 20
    ? ones[n]
    : n < 100
      ? `${tens[Math.floor(n / 10)]}${n % 10 ? "-" + ones[n % 10] : ""}`
      : `${ones[Math.floor(n / 100)]} Hundred${n % 100 ? " " + chunk(n % 100) : ""}`;
export function numberToWords(num) {
  let n = Math.floor(Math.abs(Number(num) || 0));
  if (n === 0) return "Zero";
  const parts = [];
  [
    [1e9, "Billion"],
    [1e6, "Million"],
    [1e3, "Thousand"],
  ].forEach(([v, name]) => {
    if (n >= v) {
      parts.push(`${chunk(Math.floor(n / v))} ${name}`);
      n %= v;
    }
  });
  if (n) parts.push(chunk(n));
  return parts.join(" ");
}
export function amountInWords(amount, currency = "USD") {
  const a = Math.abs(Number(amount) || 0);
  const whole = Math.floor(a);
  const cents = Math.round((a - whole) * 100);
  const names = {
    USD: ["US Dollar", "Cents"],
    BDT: ["Taka", "Paisa"],
    EUR: ["Euro", "Cents"],
    GBP: ["Pound", "Pence"],
  }[currency] || ["", ""];
  return `${names[0]} ${numberToWords(whole)}${cents ? ` and ${numberToWords(cents)} ${names[1]}` : ""} Only`.trim();
}
