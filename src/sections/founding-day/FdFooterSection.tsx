import { useMode } from '@/app/mode';
import seal from '@/assets/founding-day/seal.svg';
import { FooterSection } from '@/sections/FooterSection';
import { FdArt } from './FdArt';
import { FdLogo } from './FdLogo';

const TONES = {
  brown: {
    background: 'bg-[#231f20]',
    seal: 'text-[#f5ebda]',
    logo: 'text-[#e9dfcf]',
    onColor: true,
  },
  beige: {
    background: 'bg-[#e9dfcf] [--ddga-color-input:#6b4e45]',
    seal: 'text-[#6c4e46]',
    logo: 'text-[#6c4e46]',
    onColor: false,
  },
  white: {
    background: 'bg-background inset-shadow-[0_1px_var(--ddga-color-input)]',
    seal: 'text-[#6c4e46] dark:text-ink',
    logo: 'text-ink',
    onColor: false,
  },
} as const;

export type FdFooterTone = keyof typeof TONES;

export function FdFooterSection({ tone }: { tone: FdFooterTone }) {
  const { mode } = useMode();
  const t = TONES[tone === 'beige' && mode === 'dark' ? 'brown' : tone];

  return (
    <div className={`relative isolate overflow-clip ${t.background}`}>
      <FdArt
        src={seal}
        className={`absolute top-9 -inset-e-40.25 -z-10 h-174 w-172 opacity-5 mask-no-repeat max-md:top-auto max-md:-inset-e-66 max-md:-bottom-35 max-md:h-149 max-md:w-147 max-md:mask-contain ${t.seal}`}
      />
      <FooterSection
        className="bg-transparent"
        onColor={t.onColor}
        logo={<FdLogo className={`h-10.5 ${t.logo}`} />}
      />
    </div>
  );
}
