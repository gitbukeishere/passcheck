import type { BreachCheckResult } from "@/lib/types";

type BreachResultProps = {
  result: BreachCheckResult | null;
  loading: boolean;
  error: string | null;
  dark?: boolean;
};

export default function BreachResult({
  result,
  loading,
  error,
  dark = false,
}: BreachResultProps) {
  if (loading) {
    return (
      <div
        className={
          dark
            ? "rounded-lg bg-cyan-400/10 p-4 text-sm text-cyan-100 ring-1 ring-cyan-300/20"
            : "rounded-lg bg-blue-50 p-4 text-sm text-blue-700 ring-1 ring-blue-100"
        }
      >
        Алдагдсан нууц үгийн жагсаалтыг шалгаж байна...
      </div>
    );
  }

  if (error) {
    return (
      <div
        className={
          dark
            ? "rounded-lg bg-amber-300/10 p-4 text-sm text-amber-100 ring-1 ring-amber-200/20"
            : "rounded-lg bg-amber-50 p-4 text-sm text-amber-800 ring-1 ring-amber-100"
        }
      >
        {error}
      </div>
    );
  }

  if (!result) {
    return (
      <div
        className={
          dark
            ? "rounded-lg bg-white/8 p-4 text-sm text-slate-300 ring-1 ring-white/10"
            : "rounded-lg bg-slate-50 p-4 text-sm text-slate-500 ring-1 ring-slate-200"
        }
      >
        Товч дарж алдагдсан нууц үгийн жагсаалтыг шалгана уу.
      </div>
    );
  }

  if (result.breached) {
    return (
      <div
        className={
          dark
            ? "rounded-lg bg-red-500/12 p-4 ring-1 ring-red-300/20"
            : "rounded-lg bg-red-50 p-4 ring-1 ring-red-100"
        }
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className={dark ? "font-semibold text-red-100" : "font-semibold text-red-800"}>
            Энэ нууц үг алдагдсан жагсаалтад олдлоо.
          </p>
          <span
            className={
              dark
                ? "rounded-full bg-red-400/15 px-3 py-1 text-sm font-semibold text-red-100"
                : "rounded-full bg-red-100 px-3 py-1 text-sm font-semibold text-red-800"
            }
          >
            Солих хэрэгтэй
          </span>
        </div>
        <p className={dark ? "mt-2 text-sm text-red-100/80" : "mt-2 text-sm text-red-700"}>
          Энэ нууц үг {result.count.toLocaleString()} удаа илэрсэн байна. Үүнийг
          ашиглахгүй байхыг зөвлөе.
        </p>
      </div>
    );
  }

  return (
    <div
      className={
        dark
          ? "rounded-lg bg-emerald-400/12 p-4 ring-1 ring-emerald-300/20"
          : "rounded-lg bg-emerald-50 p-4 ring-1 ring-emerald-100"
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p
          className={
            dark ? "font-semibold text-emerald-100" : "font-semibold text-emerald-800"
          }
        >
          Энэ нууц үг мэдэгдэж буй алдагдсан жагсаалтад олдсонгүй.
        </p>
        <span
          className={
            dark
              ? "rounded-full bg-emerald-400/15 px-3 py-1 text-sm font-semibold text-emerald-100"
              : "rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-800"
          }
        >
          Олдсонгүй
        </span>
      </div>
      <p
        className={
          dark ? "mt-2 text-sm text-emerald-100/80" : "mt-2 text-sm text-emerald-700"
        }
      >
        Энэ нь сайн үзүүлэлт боловч өөр газар ашиглаагүй, хүчтэй нууц үг
        хэрэглээрэй.
      </p>
    </div>
  );
}
