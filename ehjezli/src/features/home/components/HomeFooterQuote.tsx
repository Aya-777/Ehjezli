import { Coffee } from 'lucide-react';

interface HomeFooterQuoteProps {
  quote: string;
  brand: string;
}

export function HomeFooterQuote({ quote, brand }: HomeFooterQuoteProps) {
  return (
    <footer className="mt-10 px-6 text-center">
      <div aria-hidden="true" className="mb-3 flex items-center justify-center gap-3">
        <span className="h-px w-10 bg-text-secondary/60" />
        <Coffee className="h-4 w-4 text-primary" />
        <span className="h-px w-10 bg-text-secondary/60" />
      </div>
      <p className="font-quote text-xl leading-relaxed text-primary/80">{quote}</p>
      <p className="captionRegular mt-1 text-text-secondary">{brand}</p>
    </footer>
  );
}
