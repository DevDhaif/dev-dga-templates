import palace from '@/assets/founding-day/palace.webp';
import { FdTextHero } from './FdTextHero';

export function FdPalaceHero() {
  return (
    <FdTextHero
      className="bg-[#231f20] text-white"
      logoClassName="text-[#e9dfcf]"
      titleClassName="text-[#e9dfcf]"
      textWidth="max-w-[651px]"
      art={
        <img
          className="absolute -inset-e-[117px] -top-3.5 -z-10 w-[966px] max-w-none mix-blend-luminosity max-xl:-inset-e-16 max-xl:top-auto max-xl:-bottom-16 max-xl:w-[560px] max-md:w-[500px] rtl:-scale-x-100"
          src={palace}
          alt=""
        />
      }
    />
  );
}
