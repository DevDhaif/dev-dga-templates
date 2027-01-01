import { FdKnightsHero } from './FdKnightsHero';
import { FdPalaceHero } from './FdPalaceHero';
import { FdPhotoHero } from './FdPhotoHero';
import type { FdVariant } from './variants';

export function FdHero({ variant }: { variant: FdVariant }) {
  if (variant === 'knights') return <FdKnightsHero />;
  if (variant === 'palace') return <FdPalaceHero />;
  return <FdPhotoHero color={variant === 'color'} />;
}
