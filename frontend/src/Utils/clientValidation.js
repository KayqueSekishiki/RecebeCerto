const validDdds = new Set([
  "11", "12", "13", "14", "15", "16", "17", "18", "19",
  "21", "22", "24", "27", "28", "31", "32", "33", "34", "35",
  "37", "38", "41", "42", "43", "44", "45", "46", "47", "48",
  "49", "51", "53", "54", "55", "61", "62", "63", "64", "65",
  "66", "67", "68", "69", "71", "73", "74", "75", "77", "79",
  "81", "82", "83", "84", "85", "86", "87", "88", "89", "91",
  "92", "93", "94", "95", "96", "97", "98", "99",
]);

export const onlyDigits = (value = "") => String(value).replace(/\D/g, "");

export function isValidCpf(value) {
  const cpf = onlyDigits(value);
  if (cpf.length !== 11 || /^([0-9])\1{10}$/.test(cpf)) return false;

  const digitFor = (digits) => {
    const sum = digits
      .split("")
      .reduce(
        (total, digit, index) => total + Number(digit) * (digits.length + 1 - index),
        0
      );
    const remainder = (sum * 10) % 11;
    return remainder === 10 ? 0 : remainder;
  };

  const firstDigit = digitFor(cpf.slice(0, 9));
  const secondDigit = digitFor(cpf.slice(0, 10));
  return firstDigit === Number(cpf[9]) && secondDigit === Number(cpf[10]);
}

export function isValidBrazilianPhone(value) {
  const digits = onlyDigits(value);
  const subscriberNumber = digits.slice(2);
  if (
    /^([0-9])\1+$/.test(digits) ||
    /^([0-9])\1+$/.test(subscriberNumber) ||
    !validDdds.has(digits.slice(0, 2))
  ) {
    return false;
  }

  if (digits.length === 11) return digits[2] === "9";
  return digits.length === 10 && /^[2-5]/.test(digits.slice(2));
}

export function isValidEmail(value = "") {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

export function isValidName(value = "") {
  const name = value.trim();
  return name.length >= 2 && name.length <= 120 && /\p{L}/u.test(name);
}

export function isValidUf(value = "") {
  return /^(AC|AL|AP|AM|BA|CE|DF|ES|GO|MA|MT|MS|MG|PA|PB|PR|PE|PI|RJ|RN|RS|RO|RR|SC|SP|SE|TO)$/i.test(
    value.trim()
  );
}
