import { CarouselDots } from '@/shared/components/CarouselDots';
import { useAutoRotate } from '@/shared/hooks/useAutoRotate';

interface IntroBannerProps {
  title: string;
  highlight: string;
  description: string;
  slidesCount?: number;
}

export function IntroBanner({ title, highlight, description, slidesCount = 3 }: IntroBannerProps) {
  const [active, setActive] = useAutoRotate(slidesCount);

  return (
    <section className="px-4 pt-6">
      <h2 className="h2SemiBold text-text-primary">{title}</h2>
      <p className="h1Bold text-primary">{highlight}</p>
      <p className="bodyRegular mt-2 text-text-secondary">{description}</p>

      <div className="relative mt-4 h-36 overflow-hidden rounded-2xl bg-linear-to-br from-primary to-secondary shadow-sm">
        <CarouselDots
          count={slidesCount}
          active={active}
          onSelect={setActive}
          className="absolute inset-x-0 bottom-3"
        />
      </div>
    </section>
  );
}
