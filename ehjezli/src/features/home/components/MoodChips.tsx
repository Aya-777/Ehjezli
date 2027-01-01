import { Heart, Sparkles, Star, Users, type LucideIcon } from 'lucide-react';
import type { MoodChip } from '../types/home.types';
import type { Language } from '@/app/providers/LanguageProvider';

const icons: Record<MoodChip['icon'], LucideIcon> = {
  star: Star,
  heart: Heart,
  users: Users,
  sparkles: Sparkles,
};

interface MoodChipsProps {
  chips: MoodChip[];
  lang: Language;
  activeId: string;
  onChange: (id: string) => void;
  title: string;
  viewAllLabel: string;
}

export function MoodChips({ chips, lang, activeId, onChange, title, viewAllLabel }: MoodChipsProps) {
  return (
    <section className="mt-7">
      <div className="mb-3 flex items-center justify-between px-4">
        <h3 className="h3SemiBold text-text-primary">{title}</h3>
        <button type="button" className="smallMedium text-text-secondary hover:text-primary">
          {viewAllLabel}
        </button>
      </div>

      <div className="no-scrollbar flex gap-2 overflow-x-auto px-4 pb-1">
        {chips.map((chip) => {
          const Icon = icons[chip.icon];
          const active = chip.id === activeId;
          return (
            <button
              key={chip.id}
              type="button"
              onClick={() => onChange(chip.id)}
              className={`smallMedium inline-flex shrink-0 items-center gap-1.5 rounded-full border px-4 py-2 transition-colors ${
                active
                  ? 'border-primary bg-primary text-white'
                  : 'border-border bg-surface text-text-primary hover:border-primary/40'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {chip.label[lang]}
            </button>
          );
        })}
      </div>
    </section>
  );
}
