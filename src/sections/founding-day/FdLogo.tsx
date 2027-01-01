import logo from '@/assets/founding-day/logo.svg';
import { useCopy } from '@/i18n/locale-context';
import { FdArt } from './FdArt';

export function FdLogo({ className }: { className: string }) {
  const c = useCopy().foundingDay;
  return (
    <FdArt
      src={logo}
      label={c.logoAlt}
      className={`aspect-[139/42] shrink-0 mask-contain mask-no-repeat ${className}`}
    />
  );
}
