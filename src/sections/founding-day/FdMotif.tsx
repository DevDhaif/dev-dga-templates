import about from '@/assets/founding-day/motif-about.svg';
import news from '@/assets/founding-day/motif-news.svg';
import partners from '@/assets/founding-day/motif-partners.svg';
import services from '@/assets/founding-day/motif-services.svg';

const MOTIFS = { about, services, news, partners };

export function FdMotif({ name }: { name: keyof typeof MOTIFS }) {
  return <img className="shrink-0 max-md:size-9 dark:invert" src={MOTIFS[name]} alt="" />;
}
