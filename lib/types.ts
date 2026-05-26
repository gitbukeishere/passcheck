export type StrengthLabel =
  | "Маш сул"
  | "Сул"
  | "Дунд"
  | "Хүчтэй"
  | "Маш хүчтэй";

export type PasswordChecks = {
  hasLowercase: boolean;
  hasUppercase: boolean;
  hasNumber: boolean;
  hasSymbol: boolean;
  hasLength12: boolean;
  hasLength16: boolean;
  hasCommonPattern: boolean;
};

export type PasswordAnalysis = {
  length: number;
  charsetSize: number;
  entropy: number;
  score: number;
  label: StrengthLabel;
  crackTime: string;
  suggestions: string[];
  checks: PasswordChecks;
};

export type BreachCheckResult = {
  breached: boolean;
  count: number;
};

export type PasswordGeneratorOptions = {
  length: number;
  includeUppercase: boolean;
  includeLowercase: boolean;
  includeNumbers: boolean;
  includeSymbols: boolean;
};
