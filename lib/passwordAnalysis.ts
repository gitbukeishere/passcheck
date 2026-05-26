import type { PasswordAnalysis, PasswordChecks, StrengthLabel } from "@/lib/types";

const LABELS: StrengthLabel[] = [
  "Маш сул",
  "Сул",
  "Дунд",
  "Хүчтэй",
  "Маш хүчтэй",
];

const COMMON_PATTERNS = [
  "password",
  "qwerty",
  "admin",
  "welcome",
  "letmein",
  "123456",
  "12345678",
  "111111",
  "abc123",
  "iloveyou",
];

export function calculateCharsetSize(password: string): number {
  let charsetSize = 0;

  if (/[a-z]/.test(password)) charsetSize += 26;
  if (/[A-Z]/.test(password)) charsetSize += 26;
  if (/[0-9]/.test(password)) charsetSize += 10;
  if (/[^a-zA-Z0-9]/.test(password)) charsetSize += 33;

  return charsetSize;
}

export function detectCommonPatterns(password: string): boolean {
  const normalized = password.toLowerCase();

  if (COMMON_PATTERNS.some((pattern) => normalized.includes(pattern))) {
    return true;
  }

  if (/(.)\1{4,}/.test(normalized)) {
    return true;
  }

  return /(?:0123|1234|2345|3456|4567|5678|6789)/.test(normalized);
}

export function estimateCrackTime(entropy: number): string {
  if (!Number.isFinite(entropy) || entropy <= 1) {
    return "шууд";
  }

  const guessesPerSecond = 100_000_000_000;
  const seconds = Math.pow(2, Math.min(entropy, 1024)) / guessesPerSecond / 2;

  if (seconds < 1) return "шууд";
  if (seconds < 60) return `${Math.round(seconds)} секунд`;

  const minutes = seconds / 60;
  if (minutes < 60) return `${Math.round(minutes)} минут`;

  const hours = minutes / 60;
  if (hours < 24) return `${Math.round(hours)} цаг`;

  const days = hours / 24;
  if (days < 31) return `${Math.round(days)} өдөр`;

  const months = days / 30.44;
  if (months < 12) return `${Math.round(months)} сар`;

  const years = days / 365.25;
  if (years < 100) return `${Math.round(years)} жил`;

  return `${Math.round(years / 100)} зуун`;
}

export function generateSuggestions(
  password: string,
  checks: PasswordChecks,
): string[] {
  const suggestions: string[] = [];

  if (password.length < 12) suggestions.push("Нууц үгээ дор хаяж 12 тэмдэгттэй болгоорой.");
  if (!checks.hasLength16) {
    suggestions.push("16 ба түүнээс олон тэмдэгттэй бол илүү найдвартай.");
  }
  if (!checks.hasLowercase || !checks.hasUppercase) {
    suggestions.push("Жижиг болон том үсгийг хамтад нь ашиглаарай.");
  }
  if (!checks.hasNumber) suggestions.push("Тоо нэмээрэй.");
  if (!checks.hasSymbol) suggestions.push("!, @ зэрэг тусгай тэмдэгт нэмээрэй.");
  if (checks.hasCommonPattern) {
    suggestions.push("Түгээмэл үг, гарын дараалал, давтагдсан тэмдэгтээс зайлсхийгээрэй.");
  } else {
    suggestions.push("Түгээмэл үг ашиглахаас зайлсхийгээрэй.");
    suggestions.push("qwerty эсвэл 12345 зэрэг гарын дарааллаас зайлсхийгээрэй.");
    suggestions.push("Ижил тэмдэгтийг олон давтахгүй байхыг хичээгээрэй.");
  }
  suggestions.push("4 ба түүнээс олон санамсаргүй үгийг нийлүүлж ашиглаж болно.");
  suggestions.push("Бүртгэл бүрт өөр нууц үг ашиглаарай.");

  return suggestions;
}

export function analyzePassword(password: string): PasswordAnalysis {
  const charsetSize = calculateCharsetSize(password);
  const entropy =
    password.length > 0 && charsetSize > 0
      ? password.length * Math.log2(charsetSize)
      : 0;
  const checks: PasswordChecks = {
    hasLowercase: /[a-z]/.test(password),
    hasUppercase: /[A-Z]/.test(password),
    hasNumber: /[0-9]/.test(password),
    hasSymbol: /[^a-zA-Z0-9]/.test(password),
    hasLength12: password.length >= 12,
    hasLength16: password.length >= 16,
    hasCommonPattern: detectCommonPatterns(password),
  };

  let score = 0;
  if (entropy >= 80) score = 4;
  else if (entropy >= 60) score = 3;
  else if (entropy >= 36) score = 2;
  else if (entropy >= 28) score = 1;

  const characterTypeCount = [
    checks.hasLowercase,
    checks.hasUppercase,
    checks.hasNumber,
    checks.hasSymbol,
  ].filter(Boolean).length;

  if (checks.hasCommonPattern) score -= 1;
  if (password.length > 0 && password.length < 8) score -= 1;
  if (password.length > 0 && characterTypeCount <= 1) score -= 1;

  score = Math.max(0, Math.min(4, score));

  return {
    length: password.length,
    charsetSize,
    entropy: Math.round(entropy * 10) / 10,
    score,
    label: LABELS[score],
    crackTime: estimateCrackTime(entropy),
    suggestions: generateSuggestions(password, checks),
    checks,
  };
}

export function getStrengthLabel(score: number): StrengthLabel {
  return LABELS[Math.max(0, Math.min(4, score))];
}
