import { Heart, Sparkles, Star, Users, type LucideIcon } from 'lucide-react';
import type { Language } from '@/app/providers/LanguageProvider';
import { Chip } from '@/shared/components/Chip';
import { HorizontalScroller } from '@/shared/components/HorizontalScroller';
import { SectionHeader } from '@/shared/components/SectionHeader';
import type { MoodChip } from '../types/home.types';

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
      <SectionHeader
        title={title}
        className="mb-3"
        action={
          <button type="button" className="smallMedium text-text-secondary hover:text-primary">
            {viewAllLabel}
          </button>
        }
      />

      <HorizontalScroller className="gap-2">
        {chips.map((chip) => (
          <Chip
            key={chip.id}
            icon={icons[chip.icon]}
            active={chip.id === activeId}
            onClick={() => onChange(chip.id)}
          >
            {chip.label[lang]}
          </Chip>
        ))}
      </HorizontalScroller>
    </section>
  );
}
