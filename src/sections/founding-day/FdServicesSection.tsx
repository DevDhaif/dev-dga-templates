import type { ReactNode } from 'react';
import tile from '@/assets/founding-day/services-tile.svg';
import { ServicesSection } from '@/sections/ServicesSection';
import { FdArt } from './FdArt';

interface FdServicesSectionProps {
  icon?: ReactNode;
  pattern: boolean;
}

export function FdServicesSection({ icon, pattern }: FdServicesSectionProps) {
  return (
    <div className="relative isolate [&>section]:bg-transparent!">
      {pattern ? <PatternBackground /> : null}
      <ServicesSection icon={icon} mobileAction="lg" />
    </div>
  );
}

function PatternBackground() {
  return (
    <div className="absolute inset-0 -z-10 bg-(--fd-surface) [--fd-surface:#f8f5f4] dark:[--fd-surface:var(--ddga-color-muted)]">
      <FdArt src={tile} className="absolute inset-0 text-ink opacity-10 mask-repeat" />
      <div className="absolute inset-0 bg-linear-[231deg] from-(--fd-surface) from-52% via-(--fd-surface)/60 via-93% to-(--fd-surface)/0 to-122% ltr:bg-linear-[129deg]" />
    </div>
  );
}
