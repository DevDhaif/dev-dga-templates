import { Button, Carousel, CarouselDots, CarouselSlide, CarouselViewport } from '@dev-dga/react';
import pattern from '@/assets/founding-day/banner-pattern.svg';
import seal from '@/assets/founding-day/seal.svg';
import { fill } from '@/i18n/format';
import { useCopy, useLocale } from '@/i18n/locale-context';
import { pageCopy } from '@/i18n/pages/shared';
import { FdArt } from './FdArt';
import { COLOR_PHOTOS, SEPIA_PHOTOS } from './photos';

export function FdPhotoHero({ color = false }: { color?: boolean }) {
  const c = useCopy().foundingDay.hero;
  const photos = color ? COLOR_PHOTOS : SEPIA_PHOTOS;
  const ui = pageCopy[useLocale().locale];

  return (
    <section className="[--ddga-color-border:#e5e7eb]">
      <Carousel
        className="relative block h-122.75 overflow-clip max-md:h-142.75"
        aria-label={c.label}
        aria-roledescription={ui.carousel}
        announce={(n, m) => fill(ui.announce, { n: n + 1, m })}
        autoplay
        autoplayInterval={7000}
        loop
        flush
      >
        <CarouselViewport className="h-full *:h-full">
          {photos.map(({ key, desktop, mobile }, i) => (
            <CarouselSlide
              key={key}
              className="relative"
              aria-roledescription={ui.slide}
              aria-label={fill(ui.slideOf, { n: i + 1, m: photos.length })}
            >
              <picture>
                <source media="(max-width: 767px)" srcSet={mobile} />
                <img
                  className={`size-full object-cover ${color ? '' : 'grayscale'}`}
                  src={desktop}
                  alt={c.photos[key]}
                  loading={i === 0 ? 'eager' : 'lazy'}
                />
              </picture>
              <div
                className={`absolute inset-0 bg-[#6b4e46]/30 bg-linear-to-b from-[#6b4e46]/0 from-35% to-[#6b4e46]/40 to-61% ${i ? 'md:hidden' : ''}`}
              />
            </CarouselSlide>
          ))}
        </CarouselViewport>

        <div className="absolute inset-x-0 bottom-0 isolate h-45.75 bg-[#231f20] max-md:h-57.25">
          <FdArt
            src={pattern}
            className="absolute inset-0 -z-10 text-[#d6cdcb] opacity-30 mask-repeat-y mask-position-[center_top]"
          />
          <div className="absolute inset-0 -z-10 bg-linear-to-b from-[#181010] from-17% via-[#181010]/77 via-63% to-[#181010]/0 to-114%" />
          <div className="hp-container flex justify-between gap-4 pt-8 max-md:flex-col max-md:pt-4">
            <div className="grid gap-3">
              <h1 className="text-display-xl font-semibold tracking-display rtl:origin-right rtl:scale-x-96 rtl:tracking-normal text-[#e9dfcf] max-md:text-display-md max-md:font-bold">
                {c.title}
              </h1>
              <p className="text-xl font-medium text-[#d6cdcb]">{c.tagline}</p>
            </div>
            <Button
              className="self-start"
              size="lg"
              onColor
              startIcon={
                <FdArt src={seal} className="size-6 mask-contain mask-center mask-no-repeat" />
              }
            >
              {c.cta}
            </Button>
          </div>
          <CarouselDots
            className="absolute inset-x-0 bottom-8 max-md:bottom-1.25"
            dotLabel={(i) => fill(c.slideLabel, { n: i + 1 })}
          />
        </div>
      </Carousel>
    </section>
  );
}
