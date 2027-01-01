import { useCopy } from '@/i18n/locale-context';
import {
  AboutSection,
  DigitalStampSection,
  HeaderSection,
  LastModifiedSection,
  NewsSection,
  PartnersSection,
} from '@/sections';
import {
  FD_VARIANTS,
  FdBackdrop,
  FdDivider,
  FdFooterSection,
  FdHero,
  FdMotif,
  FdPlusIcon,
  FdServicesSection,
  type FdVariant,
} from '@/sections/founding-day';

export function FoundingDayPage({ variant }: { variant: FdVariant }) {
  const { dividers, motifs, pattern, backdrop, footer } = FD_VARIANTS[variant];
  const c = useCopy();
  const [afterAbout, afterServices, afterNews] = dividers;

  return (
    <>
      <DigitalStampSection />
      <HeaderSection />
      <main className="overflow-clip">
        <FdHero variant={variant} />
        <div className={afterAbout ? '' : '[&>section]:py-[69.5px]'}>
          <AboutSection icon={motifs && <FdMotif name="about" />} plusIcon={FdPlusIcon} />
        </div>
        {afterAbout && <FdDivider src={afterAbout} />}
        <FdServicesSection icon={motifs && <FdMotif name="services" />} pattern={pattern} />
        {afterServices && <FdDivider src={afterServices} />}
        <div className="relative isolate">
          {backdrop && <FdBackdrop />}
          <NewsSection
            icon={motifs && <FdMotif name="news" />}
            mobileDescription={c.about.description}
          />
          {afterNews && <FdDivider src={afterNews} />}
          <PartnersSection icon={motifs && <FdMotif name="partners" />} />
        </div>
        <LastModifiedSection />
      </main>
      <FdFooterSection tone={footer} />
    </>
  );
}
