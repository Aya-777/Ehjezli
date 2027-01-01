import { useEffect, useState } from 'react';

interface IntroBannerProps {
  title: string;
  highlight: string;
  description: string;
  slidesCount?: number;
}

export function IntroBanner({ title, highlight, description, slidesCount = 3 }: IntroBannerProps) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setActive((i) => (i + 1) % slidesCount), 4000);
    return () => window.clearInterval(id);
  }, [slidesCount]);

  return (
    <section className="px-4 pt-6">
      <h2 className="h2SemiBold text-text-primary">{title}</h2>
      <p className="h1Bold text-primary">{highlight}</p>
      <p className="bodyRegular mt-2 text-text-secondary">{description}</p>

      <div className="relative mt-4 h-36 overflow-hidden rounded-2xl bg-linear-to-br from-primary to-secondary shadow-sm">
        <div className="absolute inset-x-0 bottom-3 flex items-center justify-center gap-1.5">
          {Array.from({ length: slidesCount }).map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Slide ${i + 1}`}
              onClick={() => setActive(i)}
              className={`h-1.5 rounded-full transition-all ${
                i === active ? 'w-5 bg-warning' : 'w-1.5 bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
