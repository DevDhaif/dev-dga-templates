import cups from '@/assets/founding-day/divider-cups.svg';
import horses from '@/assets/founding-day/divider-horses.svg';
import palms from '@/assets/founding-day/divider-palms.svg';
import wings from '@/assets/founding-day/divider-wings.svg';
import type { FdFooterTone } from './FdFooterSection';

export type FdVariant = 'heritage' | 'color' | 'knights' | 'palace';

interface FdVariantConfig {
  dividers: string[];
  motifs: boolean;
  pattern: boolean;
  backdrop: boolean;
  footer: FdFooterTone;
}

const heritage: FdVariantConfig = {
  dividers: [wings, wings, wings],
  motifs: true,
  pattern: true,
  backdrop: false,
  footer: 'brown',
};

export const FD_VARIANTS: Record<FdVariant, FdVariantConfig> = {
  heritage,
  color: heritage,
  knights: { dividers: [], motifs: false, pattern: true, backdrop: true, footer: 'beige' },
  palace: {
    dividers: [palms, horses, cups],
    motifs: false,
    pattern: false,
    backdrop: false,
    footer: 'white',
  },
};
