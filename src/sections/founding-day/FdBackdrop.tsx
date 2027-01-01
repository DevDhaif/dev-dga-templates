import backdrop from '@/assets/founding-day/backdrop.svg';
import { FdArt } from './FdArt';

export function FdBackdrop() {
  return (
    <FdArt
      src={backdrop}
      className="absolute -inset-s-[142px] top-3 -z-10 h-[842px] w-[579px] text-[#6c4e46] opacity-5 mask-no-repeat dark:text-ink"
    />
  );
}
