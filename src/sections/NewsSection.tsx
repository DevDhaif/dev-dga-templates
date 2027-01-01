import type { ReactNode } from 'react';
import {
  Button,
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardImage,
  CardTitle,
  Carousel,
  CarouselDots,
  CarouselSlide,
  CarouselViewport,
} from '@dev-dga/react';
import { useIsMobile } from '@/hooks/use-media-query';
import { fill } from '@/i18n/format';
import type { Copy } from '@/i18n/copy';
import { useCopy, useLocale } from '@/i18n/locale-context';
import { pageCopy } from '@/i18n/pages/shared';
import { SectionHead } from './SectionHead';
import { SlidePeeks } from './SlidePeeks';

function NewsCard({ card, mobile }: { card: Copy['news']['card']; mobile?: boolean }) {
  return (
    <Card className="h-full">
      <CardImage src="/images/news.jpg" alt="" aspectRatio="auto" style={{ blockSize: 250 }} />
      <CardHeader>
        <CardTitle>{card.title}</CardTitle>
        <CardDescription className="max-md:min-h-24">
          {mobile ? card.mobileDescription : card.description}
        </CardDescription>
      </CardHeader>
      <CardFooter className="mt-auto">
        <Button size="lg">{card.readMore}</Button>
      </CardFooter>
    </Card>
  );
}

interface NewsSectionProps {
  icon?: ReactNode;
  mobileDescription?: string;
}

export function NewsSection({ icon, mobileDescription }: NewsSectionProps) {
  const c = useCopy().news;
  const ui = pageCopy[useLocale().locale];
  const mobile = useIsMobile();
  const head = (
    <SectionHead
      id="hp-news-title"
      title={c.title}
      icon={icon}
      description={(mobile && mobileDescription) || c.description}
      action={
        <Button variant="outline" size={mobile ? 'md' : 'lg'}>
          {c.viewAll}
        </Button>
      }
    />
  );

  if (mobile) {
    const cards = Array.from({ length: c.mobileCount }, (_, i) => i);
    return (
      <section className="overflow-clip py-10" aria-labelledby="hp-news-title">
        <div className="hp-container">{head}</div>
        <div className="hp-container mt-8">
          <Carousel
            className="px-6"
            aria-label={c.label}
            aria-roledescription={ui.carousel}
            announce={(n, m) => fill(ui.announce, { n: n + 1, m })}
            controls="dots"
            slideSize={`${c.mobileSlide}px`}
            gap="16px"
            align="center"
            flush
          >
            {/* Pages are sized inside the 24px inset, as in the frames; the neighbours still peek to the section edge. */}
            <CarouselViewport className="overflow-visible [contain:none]">
              {cards.map((i) => (
                <CarouselSlide
                  key={i}
                  className="relative"
                  aria-roledescription={ui.slide}
                  aria-label={fill(ui.slideOf, { n: i + 1, m: cards.length })}
                >
                  <NewsCard card={c.card} mobile />
                  <SlidePeeks index={i} count={cards.length}>
                    <NewsCard card={c.card} mobile />
                  </SlidePeeks>
                </CarouselSlide>
              ))}
            </CarouselViewport>
            <CarouselDots dotLabel={(i) => fill(c.pageLabel, { n: i + 1 })} />
          </Carousel>
        </div>
      </section>
    );
  }

  const cards = Array.from({ length: c.count }, (_, i) => i);
  return (
    <section className="py-10" aria-labelledby="hp-news-title">
      <div className="hp-container grid gap-8">
        {head}
        <ul className="grid list-none grid-cols-3 gap-4 max-lg:grid-cols-2">
          {cards.map((i) => (
            <li key={i}>
              <NewsCard card={c.card} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
