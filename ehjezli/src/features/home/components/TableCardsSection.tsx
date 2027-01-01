import type { HomeSection } from '../types/home.types';
import type { Language } from '@/app/providers/LanguageProvider';

interface TableCardsSectionProps {
  section: HomeSection;
  lang: Language;
  formatTime: (time: string) => string;
  onBook: (itemId: string) => void;
}

export function TableCardsSection({ section, lang, formatTime, onBook }: TableCardsSectionProps) {
  return (
    <section className="mt-8">
      <div className="px-4">
        <h3 className="h2SemiBold text-text-primary">{section.title[lang]}</h3>
        <p className="smallRegular text-text-secondary">{section.subtitle[lang]}</p>
      </div>

      <div className="no-scrollbar mt-3 flex snap-x gap-3 overflow-x-auto px-4 pb-1">
        {section.items.map((item) => (
          <article
            key={item.id}
            className="w-64 shrink-0 snap-start overflow-hidden rounded-2xl border border-border bg-surface shadow-sm"
          >
            <div className="relative h-32 bg-linear-to-br from-primary/80 via-secondary/50 to-background">
              {item.imageUrl && (
                <img src={item.imageUrl} alt="" className="h-full w-full object-cover" />
              )}
              <span className="captionBold absolute start-2 top-2 rounded-full bg-primary/50 px-2 py-0.5 text-white">
                {item.tag[lang]}
              </span>
              <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent p-3">
                <h4 className="bodySemiBold text-white">{item.name[lang]}</h4>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 p-3">
              <div className="flex flex-col gap-0">
                <p className="bodyBold text-text-primary">{item.subtitle[lang]}</p>
                <p className="smallBold text-text-secondary">{formatTime(item.time)}</p>
              </div>
              <button
                type="button"
                onClick={() => onBook(item.id)}
                className="captionBold rounded-full bg-primary px-4 py-1.5 text-white transition-colors hover:bg-primary hover:text-white"
              >
                {item.cta[lang]}
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
