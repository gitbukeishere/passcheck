import type { PasswordAnalysis } from "@/lib/types";

const SEGMENT_COLORS = [
  "bg-red-500",
  "bg-orange-400",
  "bg-amber-300",
  "bg-emerald-500",
  "bg-blue-600",
];

const labelStyles = {
  "Маш сул": "bg-red-50 text-red-700",
  Сул: "bg-orange-50 text-orange-700",
  Дунд: "bg-amber-50 text-amber-700",
  Хүчтэй: "bg-emerald-50 text-emerald-700",
  "Маш хүчтэй": "bg-blue-50 text-blue-700",
};

type StrengthMeterProps = {
  analysis: PasswordAnalysis;
  breached?: boolean;
};

export default function StrengthMeter({ analysis, breached }: StrengthMeterProps) {
  const checkRows = [
    ["Жижиг үсэг", analysis.checks.hasLowercase],
    ["Том үсэг", analysis.checks.hasUppercase],
    ["Тоо", analysis.checks.hasNumber],
    ["Тусгай тэмдэгт", analysis.checks.hasSymbol],
    ["Дор хаяж 12 тэмдэгт", analysis.checks.hasLength12],
    ["Дор хаяж 16 тэмдэгт", analysis.checks.hasLength16],
    ["Илэрхий загваргүй", !analysis.checks.hasCommonPattern],
  ] as const;

  return (
    <section className="space-y-5" aria-label="Нууц үгийн бат бөх байдал">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-950">Аюулгүй байдлын шалгалт</h2>
          <p className="text-sm text-slate-500">
            Энэ нууц үгийг таахад хэр хэцүү болохыг ойролцоогоор харуулна.
          </p>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-sm font-semibold ${labelStyles[analysis.label]}`}
        >
          {analysis.label}
        </span>
      </div>

      <div className="grid grid-cols-5 gap-2" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, index) => (
          <div
            key={index}
            className={`meter-segment h-3 rounded-full ${
              index <= analysis.score ? SEGMENT_COLORS[index] : "bg-slate-200"
            }`}
            style={{ animationDelay: `${index * 70}ms` }}
          />
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-lg bg-slate-50 p-4 ring-1 ring-slate-200">
          <p className="text-sm font-medium text-slate-600">Санамсаргүй байдлын оноо</p>
          <p className="mt-1 font-mono text-2xl text-slate-950">
            {analysis.entropy.toFixed(1)}
          </p>
          <p className="text-xs text-slate-500">их байх тусам сайн</p>
        </div>
        <div className="rounded-lg bg-slate-50 p-4 ring-1 ring-slate-200">
          <p className="text-sm font-medium text-slate-600">
            Таахад хэр хугацаа орох вэ?
          </p>
          <p className="mt-1 text-lg font-semibold text-slate-950">
            {analysis.crackTime}
          </p>
          <p className="text-xs text-slate-500">ойролцоо тооцоо</p>
        </div>
        <div className="rounded-lg bg-slate-50 p-4 ring-1 ring-slate-200">
          <p className="text-sm font-medium text-slate-600">Урт</p>
          <p className="mt-1 font-mono text-2xl text-slate-950">
            {analysis.length}
          </p>
          <p className="text-xs text-slate-500">тэмдэгт</p>
        </div>
      </div>

      {breached ? (
        <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700 ring-1 ring-red-100">
          Энэ нууц үг алдагдсан жагсаалтад байна. Өөр нууц үг сонгоорой.
        </div>
      ) : null}

      <div className="grid gap-2 sm:grid-cols-2">
        {checkRows.map(([label, passed]) => (
          <div
            key={label}
            className="flex items-center justify-between rounded-md bg-white px-3 py-2 text-sm ring-1 ring-slate-200"
          >
            <span className="text-slate-700">{label}</span>
            <span className={passed ? "text-emerald-700" : "text-slate-400"}>
              {passed ? "Тийм" : "Үгүй"}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
