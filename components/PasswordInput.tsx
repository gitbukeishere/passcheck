"use client";

import { useState } from "react";

type PasswordInputProps = {
  value: string;
  onChange: (value: string) => void;
  onClear: () => void;
  onCheck: () => void;
  isChecking: boolean;
  checkDisabled: boolean;
  compact?: boolean;
};

export default function PasswordInput({
  value,
  onChange,
  onClear,
  onCheck,
  isChecking,
  checkDisabled,
  compact = false,
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="space-y-4">
      {!compact ? (
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <label
              htmlFor="password"
              className="text-sm font-semibold text-slate-900"
            >
              Нууц үг оруулах
            </label>
            <p className="mt-1 text-sm text-slate-500">
              Нэг мөрөөс бат бөх байдал болон алдагдлыг шалгаарай.
            </p>
          </div>
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            Хадгалахгүй
          </span>
        </div>
      ) : null}
      <label htmlFor="password" className="sr-only">
        Нууц үг оруулах
      </label>
      <div className="input-shell flex min-h-20 flex-col overflow-hidden rounded-2xl border border-white/15 bg-white/95 shadow-2xl shadow-blue-950/30 backdrop-blur focus-within:border-cyan-300 sm:flex-row">
        <input
          id="password"
          type={visible ? "text" : "password"}
          value={value}
          maxLength={256}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Шалгах нууц үгээ оруулна уу"
          autoComplete="off"
          spellCheck={false}
          className="min-h-16 min-w-0 flex-1 bg-transparent px-5 py-4 text-lg text-slate-950 placeholder:text-slate-400 outline-none"
        />
        <div className="flex border-t border-slate-200 sm:border-l sm:border-t-0">
          <button
            type="button"
            onClick={() => setVisible((current) => !current)}
            className="min-w-20 px-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            {visible ? "Нуух" : "Харах"}
          </button>
          <button
            type="button"
            onClick={onClear}
            disabled={!value}
            className="min-w-20 border-l border-slate-200 px-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:text-slate-300"
          >
            Цэвэрлэх
          </button>
          <button
            type="button"
            onClick={onCheck}
            disabled={checkDisabled}
            className="action-button min-w-40 bg-cyan-500 px-5 py-4 text-sm font-bold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500"
          >
            {isChecking ? "Шалгаж байна..." : "Нууц үг шалгах"}
          </button>
        </div>
      </div>
    </div>
  );
}
