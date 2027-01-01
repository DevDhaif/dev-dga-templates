import type { ReactNode } from 'react';
import { Carousel, CarouselDots, CarouselSlide, CarouselViewport } from '@dev-dga/react';
import { fill } from '@/i18n/format';
import { useCopy, useLocale } from '@/i18n/locale-context';
import { pageCopy } from '@/i18n/pages/shared';
import { FdLogo } from './FdLogo';

interface FdTextHeroProps {
  art: ReactNode;
  className: string;
  logoClassName: string;
  titleClassName: string;
  textWidth: string;
  children?: ReactNode;
}

const SLIDES = [0, 1, 2, 3];

export function FdTextHero({
  art,
  className,
  logoClassName,
  titleClassName,
  textWidth,
  children,
}: FdTextHeroProps) {
  const c = useCopy().foundingDay.hero;
  const ui = pageCopy[useLocale().locale];

  return (
    <section
      className={`relative isolate h-122.75 overflow-clip [--ddga-color-border:#e5e7eb] max-xl:h-auto max-xl:min-h-142.75 ${className}`}
    >
      {art}
      <Carousel
        className="hp-container block h-full py-10 max-xl:pb-70 max-md:pb-60"
        aria-label={c.label}
        aria-roledescription={ui.carousel}
        announce={(n, m) => fill(ui.announce, { n: n + 1, m })}
        gap="32px"
        flush
      >
        <FdLogo className={`h-12 self-start justify-self-start ${logoClassName}`} />
        <CarouselViewport className="mt-8">
          {SLIDES.map((i) => {
            const Heading = i === 0 ? 'h1' : 'h2';
            return (
              <CarouselSlide
                key={i}
                className="flex items-center xl:min-h-69.75"
                aria-roledescription={ui.slide}
                aria-label={fill(ui.slideOf, { n: i + 1, m: SLIDES.length })}
              >
                <div className={`grid gap-6 ${textWidth}`}>
                  <Heading
                    className={`text-display-xl font-semibold tracking-display rtl:origin-right rtl:scale-x-96 rtl:tracking-normal max-md:text-display-md ${titleClassName}`}
                  >
                    {c.title}
                  </Heading>
                  <p className="text-xl max-md:text-base">{c.description}</p>
                </div>
              </CarouselSlide>
            );
          })}
        </CarouselViewport>
        <CarouselDots
          className="absolute inset-x-0 bottom-8 max-md:bottom-1.25"
          dotLabel={(i) => fill(c.slideLabel, { n: i + 1 })}
        />
      </Carousel>
      {children}
    </section>
  );
}
