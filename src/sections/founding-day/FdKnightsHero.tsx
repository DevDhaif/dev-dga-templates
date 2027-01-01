import { FloatingButton } from '@dev-dga/react';
import ehsan from '@/assets/founding-day/ehsan.svg';
import riders from '@/assets/founding-day/riders.webp';
import skyline from '@/assets/founding-day/skyline.webp';
import { useCopy } from '@/i18n/locale-context';
import { FdTextHero } from './FdTextHero';

export function FdKnightsHero() {
  const c = useCopy().foundingDay.hero;

  return (
    <FdTextHero
      className="bg-[#f2e9da] text-[#181010]"
      logoClassName="text-[#6c4e46]"
      titleClassName="text-[#422e2b]"
      textWidth="max-w-[766px] ltr:max-w-[700px]"
      art={
        <div className="absolute inset-0 -z-10 ltr:-scale-x-100" aria-hidden="true">
          <img className="size-full object-cover" src={skyline} alt="" />
          <img
            className="absolute bottom-0 left-0 w-[639px] max-xl:w-[540px] max-md:w-[400px]"
            src={riders}
            alt=""
          />
        </div>
      }
    >
      <div className="hp-container pointer-events-none absolute inset-x-0 bottom-8">
        <FloatingButton
          className="pointer-events-auto"
          size="sm"
          aria-label={c.ehsan}
          icon={<img className="-my-[1.5px] h-6.75 w-6" src={ehsan} alt="" />}
        />
      </div>
    </FdTextHero>
  );
}
