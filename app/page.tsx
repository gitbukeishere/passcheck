"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import BreachResult from "@/components/BreachResult";
import PasswordGenerator from "@/components/PasswordGenerator";
import PasswordInput from "@/components/PasswordInput";
import PrivacyNote from "@/components/PrivacyNote";
import StrengthMeter from "@/components/StrengthMeter";
import SuggestionList from "@/components/SuggestionList";
import { analyzePassword, getStrengthLabel } from "@/lib/passwordAnalysis";
import type { BreachCheckResult, PasswordAnalysis } from "@/lib/types";
import logo from "@/logo.png";

function applyBreachPenalty(
  analysis: PasswordAnalysis,
  breachResult: BreachCheckResult | null,
): PasswordAnalysis {
  if (!breachResult?.breached) {
    return analysis;
  }

  const score = Math.max(0, analysis.score - 1);

  return {
    ...analysis,
    score,
    label: getStrengthLabel(score),
    suggestions: [
      "Энэ нууц үг алдагдсан жагсаалтад байна. Өөр нууц үг сонгоорой.",
      ...analysis.suggestions,
    ],
  };
}

export default function Home() {
  const [password, setPassword] = useState("");
  const [breachResult, setBreachResult] = useState<BreachCheckResult | null>(null);
  const [breachError, setBreachError] = useState<string | null>(null);
  const [isChecking, setIsChecking] = useState(false);

  const baseAnalysis = useMemo(() => analyzePassword(password), [password]);
  const analysis = useMemo(
    () => applyBreachPenalty(baseAnalysis, breachResult),
    [baseAnalysis, breachResult],
  );

  function handlePasswordChange(nextPassword: string) {
    setPassword(nextPassword);
    setBreachResult(null);
    setBreachError(null);
  }

  function handleClear() {
    setPassword("");
    setBreachResult(null);
    setBreachError(null);
  }

  async function handleBreachCheck() {
    if (!password) return;

    setIsChecking(true);
    setBreachError(null);
    setBreachResult(null);

    try {
      const response = await fetch("/api/check-breach", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ password }),
      });
      const data = (await response.json()) as
        | BreachCheckResult
        | { error?: string };

      if (!response.ok) {
        setBreachError(
          "error" in data && data.error
            ? data.error
            : "Алдагдлын шалгалтыг дуусгаж чадсангүй.",
        );
        return;
      }

      setBreachResult(data as BreachCheckResult);
    } catch {
      setBreachError("Алдагдлын шалгалтын үйлчилгээтэй холбогдож чадсангүй.");
    } finally {
      setIsChecking(false);
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-black text-white">
      <div className="animated-backdrop" aria-hidden="true">
        <div className="glow-orb glow-orb-main" />
        <div className="glow-orb glow-orb-side" />
        <div className="motion-grid" />
      </div>

      <section className="relative z-10 flex min-h-screen flex-col px-4 py-6 sm:px-6 lg:px-8">
        <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4">
          <Image
            src={logo}
            alt="PassCheck лого"
            priority
            className="logo-mark logo-transparent h-auto w-24 sm:w-32"
          />
          <nav
            aria-label="Холбоо барих холбоосууд"
            className="flex items-center gap-2 sm:gap-3"
          >
            <span className="hidden text-sm font-medium text-slate-300 sm:inline">
              Админтай холбогдох
            </span>
            <a
              href="https://github.com/gitbukeishere/"
              target="_blank"
              rel="noreferrer"
              className="contact-link contact-icon-link"
              aria-label="Github"
              title="Github"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="size-5"
                fill="currentColor"
              >
                <path d="M12 .5A11.5 11.5 0 0 0 8.36 22.9c.58.1.8-.25.8-.56v-2.02c-3.26.7-3.95-1.38-3.95-1.38-.53-1.35-1.3-1.71-1.3-1.71-1.06-.72.08-.71.08-.71 1.17.08 1.79 1.2 1.79 1.2 1.04 1.78 2.73 1.27 3.4.97.1-.76.4-1.27.74-1.56-2.6-.3-5.34-1.3-5.34-5.78 0-1.28.46-2.33 1.2-3.15-.12-.3-.52-1.49.12-3.1 0 0 .98-.32 3.2 1.2a11.1 11.1 0 0 1 5.82 0c2.22-1.52 3.2-1.2 3.2-1.2.64 1.61.24 2.8.12 3.1.75.82 1.2 1.87 1.2 3.15 0 4.5-2.74 5.48-5.35 5.77.42.37.8 1.09.8 2.2v3.26c0 .31.21.67.81.56A11.5 11.5 0 0 0 12 .5Z" />
              </svg>
            </a>
            <a
              href="mailto:bujingaravwork@gmail.com"
              className="contact-link contact-icon-link"
              aria-label="Gmail"
              title="Gmail"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="size-5"
                fill="none"
              >
                <path
                  d="M4.5 6.75h15v10.5h-15V6.75Z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <path
                  d="m5.25 7.5 6.75 5.25 6.75-5.25"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </nav>
        </header>

        <div className="mx-auto flex w-full max-w-4xl flex-1 items-center justify-center py-10">
          <div className="motion-card w-full text-center">
            <p className="mx-auto mb-4 inline-flex rounded-full border border-white/10 bg-white/8 px-4 py-2 text-xs font-semibold text-cyan-100 backdrop-blur">
              Нууцлалтай нууц үг шалгагч
            </p>
            <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Нууц үгийн бат бөх байдлаа шалгаарай
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-300">
              Нууц үг тань хэр найдвартай эсэхийг мэдэж, алдагдсан жагсаалтад
              байгаа эсэхийг хадгалахгүйгээр шалгаарай.
            </p>

            <div className="mx-auto mt-10 max-w-3xl">
              <PasswordInput
                value={password}
                onChange={handlePasswordChange}
                onClear={handleClear}
                onCheck={handleBreachCheck}
                isChecking={isChecking}
                checkDisabled={!password || isChecking}
                compact
              />

              <div className="mt-5 rounded-2xl border border-white/10 bg-white/10 p-4 text-left shadow-2xl shadow-black/25 backdrop-blur-md sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm text-slate-300">Нууц үгийн түвшин</p>
                    <p
                      className={`mt-1 text-2xl font-bold ${
                        analysis.score <= 1
                          ? "text-red-300"
                          : analysis.score === 2
                            ? "text-yellow-200"
                            : "text-emerald-300"
                      }`}
                    >
                      {analysis.label}
                    </p>
                  </div>
                  <p className="rounded-full bg-white/10 px-3 py-1 text-sm text-slate-200">
                    Таах хугацааны ойролцоо тооцоо: {analysis.crackTime}
                  </p>
                </div>

                <div className="mt-4 grid grid-cols-5 gap-2" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <div
                      key={index}
                      className={`meter-segment h-2.5 rounded-full ${
                        index <= analysis.score
                          ? analysis.score <= 1
                            ? "bg-red-400"
                            : analysis.score === 2
                              ? "bg-yellow-300"
                              : "bg-emerald-400"
                          : "bg-white/15"
                      }`}
                      style={{ animationDelay: `${index * 70}ms` }}
                    />
                  ))}
                </div>

                <div className="mt-4">
                  <BreachResult
                    result={breachResult}
                    loading={isChecking}
                    error={breachError}
                    dark
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 px-4 pb-10 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
          <div className="motion-card rounded-2xl border border-white/10 bg-white/95 p-5 text-slate-900 shadow-2xl shadow-black/30 sm:p-6">
            <div className="space-y-7">
              <StrengthMeter
                analysis={analysis}
                breached={Boolean(breachResult?.breached)}
              />

              <div className="space-y-3">
                <div>
                  <h2 className="text-lg font-semibold text-slate-950">
                    Алдагдлын шалгалтын дэлгэрэнгүй
                  </h2>
                  <p className="text-sm text-slate-500">
                    Энэ хэсэг таны нууц үг алдагдсан жагсаалтад байгаа эсэхийг
                    шалгана.
                  </p>
                </div>
                <BreachResult
                  result={breachResult}
                  loading={isChecking}
                  error={breachError}
                />
              </div>

              <SuggestionList suggestions={analysis.suggestions} />
            </div>
          </div>

          <PasswordGenerator onUsePassword={handlePasswordChange} />
        </div>

        <div className="mx-auto mt-6 max-w-6xl">
          <PrivacyNote />
        </div>
      </section>
    </main>
  );
}
