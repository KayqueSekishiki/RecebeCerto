import { AppError, normalizeEmail, requireFields } from "./errors.js";

const validDdds = new Set([
  "11", "12", "13", "14", "15", "16", "17", "18", "19",
  "21", "22", "24", "27", "28", "31", "32", "33", "34", "35",
  "37", "38", "41", "42", "43", "44", "45", "46", "47", "48",
  "49", "51", "53", "54", "55", "61", "62", "63", "64", "65",
  "66", "67", "68", "69", "71", "73", "74", "75", "77", "79",
  "81", "82", "83", "84", "85", "86", "87", "88", "89", "91",
  "92", "93", "94", "95", "96", "97", "98", "99",
]);

const onlyDigits = (value) => String(value || "").replace(/\D/g, "");

function isValidCpf(value) {
  const cpf = onlyDigits(value);
  if (cpf.length !== 11 || /^([0-9])\1{10}$/.test(cpf)) return false;

  const digitFor = (digits) => {
    const sum = digits
      .split("")
      .reduce(
        (total, digit, index) =>
          total + Number(digit) * (digits.length + 1 - index),
        0
      );
    const remainder = (sum * 10) % 11;
    return remainder === 10 ? 0 : remainder;
  };

  return (
    digitFor(cpf.slice(0, 9)) === Number(cpf[9]) &&
    digitFor(cpf.slice(0, 10)) === Number(cpf[10])
  );
}

function isValidPhone(value) {
  const phone = onlyDigits(value);
  const subscriberNumber = phone.slice(2);
  if (
    /^([0-9])\1+$/.test(phone) ||
    /^([0-9])\1+$/.test(subscriberNumber) ||
    !validDdds.has(phone.slice(0, 2))
  ) {
    return false;
  }
  if (phone.length === 11) return phone[2] === "9";
  return phone.length === 10 && /^[2-5]/.test(phone.slice(2));
}

const validUfs = new Set([
  "AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MT",
  "MS", "MG", "PA", "PB", "PR", "PE", "PI", "RJ", "RN", "RS", "RO",
  "RR", "SC", "SP", "SE", "TO",
]);

export function validateClientValues(body, fields) {
  requireFields(body, ["name", "email", "cpf", "phone"]);

  const name = String(body.name || "").trim();
  const email = normalizeEmail(body.email);
  const cpf = onlyDigits(body.cpf);
  const phone = onlyDigits(body.phone);
  const cep = onlyDigits(body.cep);
  const uf = String(body.uf || "").trim().toUpperCase();

  if (name.length < 2 || name.length > 120 || !/\p{L}/u.test(name)) {
    throw new AppError(400, "name", "Informe um nome válido.");
  }
  if (
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)
  ) {
    throw new AppError(400, "email", "Informe um e-mail válido.");
  }
  if (!isValidCpf(cpf)) {
    throw new AppError(400, "cpf", "Informe um CPF válido.");
  }
  if (!isValidPhone(phone)) {
    throw new AppError(
      400,
      "phone",
      "Informe um telefone brasileiro válido com DDD."
    );
  }
  if (
    body.cep !== undefined &&
    body.cep !== null &&
    String(body.cep).trim() !== "" &&
    (cep.length !== 8 || /^([0-9])\1{7}$/.test(cep))
  ) {
    throw new AppError(400, "cep", "Informe um CEP válido com 8 números.");
  }
  if (uf && !validUfs.has(uf)) {
    throw new AppError(400, "uf", "Informe uma UF válida.");
  }

  const normalized = {
    name,
    email,
    cpf,
    phone,
    cep: cep || null,
    uf: uf || null,
  };

  return fields.map((field) => {
    if (Object.hasOwn(normalized, field)) return normalized[field];
    if (body[field] === undefined || body[field] === null) return null;
    const value = String(body[field]).trim();
    return value === "" ? null : value;
  });
}
