import type { Language } from '@/app/providers/LanguageProvider';
import { Badge } from '@/shared/components/Badge';
import { Button } from '@/shared/components/Button';
import { CoverImage } from '@/shared/components/CoverImage';
import type { TableCardItem } from '../types/home.types';

interface TableCardProps {
  item: TableCardItem;
  lang: Language;
  formatTime: (time: string) => string;
  onBook: (itemId: string) => void;
}

export function TableCard({ item, lang, formatTime, onBook }: TableCardProps) {
  return (
    <article className="w-64 shrink-0 snap-start overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
      <CoverImage imageUrl={item.imageUrl} className="h-32">
        <Badge tone="primary" className="absolute start-2 top-2">
          {item.tag[lang]}
        </Badge>
        <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent p-3">
          <h4 className="bodySemiBold text-white">{item.name[lang]}</h4>
        </div>
      </CoverImage>

      <div className="flex items-center justify-between gap-2 p-3">
        <div className="flex flex-col gap-0">
          <p className="bodyBold text-text-primary">{item.subtitle[lang]}</p>
          <p className="smallBold text-text-secondary">{formatTime(item.time)}</p>
        </div>
        <Button size="xs" shape="pill" onClick={() => onBook(item.id)}>
          {item.cta[lang]}
        </Button>
      </div>
    </article>
  );
}
