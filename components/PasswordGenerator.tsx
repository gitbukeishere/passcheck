"use client";

import { useMemo, useState } from "react";
import { generatePassword } from "@/lib/passwordGenerator";
import type { PasswordGeneratorOptions } from "@/lib/types";

type PasswordGeneratorProps = {
  onUsePassword: (password: string) => void;
};

export default function PasswordGenerator({
  onUsePassword,
}: PasswordGeneratorProps) {
  const [options, setOptions] = useState<PasswordGeneratorOptions>({
    length: 16,
    includeUppercase: true,
    includeLowercase: true,
    includeNumbers: true,
    includeSymbols: true,
  });
  const [generatedPassword, setGeneratedPassword] = useState(() =>
    generatePassword(options),
  );
  const [copyStatus, setCopyStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const selectedTypeCount = useMemo(
    () =>
      [
        options.includeLowercase,
        options.includeUppercase,
        options.includeNumbers,
        options.includeSymbols,
      ].filter(Boolean).length,
    [options],
  );

  function updateOption<Key extends keyof PasswordGeneratorOptions>(
    key: Key,
    value: PasswordGeneratorOptions[Key],
  ) {
    setOptions((current) => ({ ...current, [key]: value }));
    setError(null);
    setCopyStatus(null);
  }

  function handleGenerate() {
    try {
      const password = generatePassword(options);
      setGeneratedPassword(password);
      setError(null);
      setCopyStatus(null);
    } catch (caughtError) {
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : "Нууц үг үүсгэж чадсангүй.",
      );
    }
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(generatedPassword);
      setCopyStatus("Хуулагдлаа");
    } catch {
      setCopyStatus("Хуулахад алдаа гарлаа");
    }
  }

  const checkboxes = [
    ["includeUppercase", "Том үсэг"],
    ["includeLowercase", "Жижиг үсэг"],
    ["includeNumbers", "Тоо"],
    ["includeSymbols", "Тусгай тэмдэгт"],
  ] as const;

  return (
    <aside className="motion-card rounded-2xl border border-white/10 bg-white/95 p-5 text-slate-900 shadow-2xl shadow-black/30 sm:p-6">
      <div className="mb-5">
        <h2 className="text-xl font-semibold text-slate-950">
          Хүчтэй нууц үг үүсгэх
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Таахад хэцүү нууц үг автоматаар үүсгэнэ.
        </p>
      </div>

      <div className="space-y-5">
        <div>
          <div className="mb-2 flex items-center justify-between">
            <label htmlFor="length" className="text-sm font-medium text-slate-700">
              Урт
            </label>
            <span className="font-mono text-sm text-blue-700">{options.length}</span>
          </div>
          <input
            id="length"
            type="range"
            min={8}
            max={32}
            value={options.length}
            onChange={(event) =>
              updateOption("length", Number.parseInt(event.target.value, 10))
            }
            className="w-full accent-blue-600"
          />
        </div>

        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          {checkboxes.map(([key, label]) => (
            <label
              key={key}
              className="flex min-h-11 items-center gap-3 rounded-lg bg-slate-50 px-3 text-sm text-slate-700 ring-1 ring-slate-200"
            >
              <input
                type="checkbox"
                checked={options[key]}
                disabled={options[key] && selectedTypeCount === 1}
                onChange={(event) => updateOption(key, event.target.checked)}
                className="size-4 accent-blue-600"
              />
              {label}
            </label>
          ))}
        </div>

        <div className="rounded-lg bg-slate-50 p-4 ring-1 ring-slate-200">
          <p className="break-all font-mono text-sm leading-6 text-slate-900">
            {generatedPassword}
          </p>
        </div>

        {error ? <p className="text-sm text-amber-700">{error}</p> : null}
        {copyStatus ? <p className="text-sm text-slate-500">{copyStatus}</p> : null}

        <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
          <button
            type="button"
            onClick={handleGenerate}
            className="action-button rounded-lg bg-blue-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
          >
            Үүсгэх
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="action-button rounded-lg bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-200"
          >
            Хуулах
          </button>
          <button
            type="button"
            onClick={() => onUsePassword(generatedPassword)}
            className="action-button rounded-lg bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-100"
          >
            Ашиглах
          </button>
        </div>
      </div>
    </aside>
  );
}
