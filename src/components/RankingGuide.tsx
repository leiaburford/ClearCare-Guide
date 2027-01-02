import type { RankingSection } from "@/lib/ranking-content";

export function RankingGuide({ section }: { section: RankingSection }) {
  return (
    <section className="mt-8 rounded-2xl border border-line bg-paper p-5">
      <h2 className="font-serif text-2xl text-slate">{section.heading}</h2>
      <div className="mt-4 space-y-4 leading-7 text-slate-soft">
        {section.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <div className="mt-6">
        <h3 className="font-serif text-xl text-slate">{section.faq.question}</h3>
        <p className="mt-2 leading-7 text-slate-soft">{section.faq.answer}</p>
      </div>
    </section>
  );
}
