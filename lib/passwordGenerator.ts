import type { PasswordGeneratorOptions } from "@/lib/types";

const LOWERCASE = "abcdefghijklmnopqrstuvwxyz";
const UPPERCASE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const NUMBERS = "0123456789";
const SYMBOLS = "!@#$%^&*()-_=+[]{};:,.<>/?";

const DEFAULT_OPTIONS: PasswordGeneratorOptions = {
  length: 16,
  includeUppercase: true,
  includeLowercase: true,
  includeNumbers: true,
  includeSymbols: true,
};

function getRandomInt(maxExclusive: number): number {
  if (maxExclusive <= 0) {
    throw new Error("Санамсаргүй сонголтын хүрээ эерэг байх ёстой.");
  }

  const cryptoApi = globalThis.crypto;
  if (!cryptoApi?.getRandomValues) {
    throw new Error("Аюулгүй санамсаргүй үүсгэгч боломжгүй байна.");
  }

  const maxUint32 = 0xffffffff;
  const limit = maxUint32 - (maxUint32 % maxExclusive);
  const values = new Uint32Array(1);

  do {
    cryptoApi.getRandomValues(values);
  } while (values[0] >= limit);

  return values[0] % maxExclusive;
}

function pickCharacter(charset: string): string {
  return charset[getRandomInt(charset.length)];
}

function shuffleCharacters(characters: string[]): string[] {
  const shuffled = [...characters];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = getRandomInt(index + 1);
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }

  return shuffled;
}

export function generatePassword(
  options: Partial<PasswordGeneratorOptions> = {},
): string {
  const settings = { ...DEFAULT_OPTIONS, ...options };
  const length = Math.max(8, Math.min(32, Math.floor(settings.length)));
  const selectedSets = [
    settings.includeLowercase ? LOWERCASE : "",
    settings.includeUppercase ? UPPERCASE : "",
    settings.includeNumbers ? NUMBERS : "",
    settings.includeSymbols ? SYMBOLS : "",
  ].filter(Boolean);

  if (selectedSets.length === 0) {
    throw new Error("Дор хаяж нэг төрлийн тэмдэгт сонгоно уу.");
  }

  const combined = selectedSets.join("");
  const characters = selectedSets.slice(0, length).map(pickCharacter);

  while (characters.length < length) {
    characters.push(pickCharacter(combined));
  }

  return shuffleCharacters(characters).join("");
}
