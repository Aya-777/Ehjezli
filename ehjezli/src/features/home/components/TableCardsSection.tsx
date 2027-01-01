import type { Language } from '@/app/providers/LanguageProvider';
import { HorizontalScroller } from '@/shared/components/HorizontalScroller';
import { SectionHeader } from '@/shared/components/SectionHeader';
import type { HomeSection } from '../types/home.types';
import { TableCard } from './TableCard';

interface TableCardsSectionProps {
  section: HomeSection;
  lang: Language;
  formatTime: (time: string) => string;
  onBook: (itemId: string) => void;
}

export function TableCardsSection({ section, lang, formatTime, onBook }: TableCardsSectionProps) {
  return (
    <section className="mt-8">
      <SectionHeader size="lg" title={section.title[lang]} subtitle={section.subtitle[lang]} />

      <HorizontalScroller className="mt-3 snap-x">
        {section.items.map((item) => (
          <TableCard key={item.id} item={item} lang={lang} formatTime={formatTime} onBook={onBook} />
        ))}
      </HorizontalScroller>
    </section>
  );
}
