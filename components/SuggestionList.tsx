type SuggestionListProps = {
  suggestions: string[];
};

export default function SuggestionList({ suggestions }: SuggestionListProps) {
  return (
    <section className="space-y-3" aria-label="Зөвлөмжүүд">
      <h2 className="text-lg font-semibold text-slate-950">Хэрхэн сайжруулах вэ</h2>
      <ul className="space-y-2">
        {suggestions.map((suggestion) => (
          <li
            key={suggestion}
            className="rounded-md bg-slate-50 px-3 py-2 text-sm text-slate-700 ring-1 ring-slate-200"
          >
            {suggestion}
          </li>
        ))}
      </ul>
    </section>
  );
}
