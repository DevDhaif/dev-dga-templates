import type { ComponentType, ReactNode, SVGProps } from 'react';
import { Button, Card, CardHeader, CardIcon } from '@dev-dga/react';
import { UserGroupIcon } from '@/assets/dga-icons';
import { PlantIcon, PlusIcon, StarIcon } from '@/assets/icons';
import { useIsMobile } from '@/hooks/use-media-query';
import { useCopy } from '@/i18n/locale-context';
import { SectionHead } from './SectionHead';

interface AboutSectionProps {
  icon?: ReactNode;
  plusIcon?: ComponentType<SVGProps<SVGSVGElement>>;
}

export function AboutSection({ icon, plusIcon = PlusIcon }: AboutSectionProps) {
  const icons = { users: UserGroupIcon, plus: plusIcon, star: StarIcon, plant: PlantIcon };
  const c = useCopy().about;
  const mobile = useIsMobile();
  return (
    <section className="py-10" aria-labelledby="hp-about-title">
      <div className="hp-container grid gap-8">
        <SectionHead
          id="hp-about-title"
          title={c.title}
          icon={icon}
          description={c.description}
          descriptionClassName="max-w-[964px]"
          action={
            <Button variant="outline" size={mobile ? 'md' : 'lg'}>
              {c.action}
            </Button>
          }
        />
        <ul className="flex list-none flex-wrap justify-center gap-8 rtl:flex-row-reverse">
          {c.stats.map((stat, i) => {
            const Icon = icons[stat.icon as keyof typeof icons];
            return (
              <Card key={i} asChild variant="plain" align="center">
                <li className="w-56 max-md:w-[139px]">
                  <CardHeader>
                    <CardIcon featured size="lg">
                      <Icon className="text-ink-brand" />
                    </CardIcon>
                    <p className="text-display-lg font-normal tracking-display text-sa-800 rtl:tracking-normal dark:text-primary">
                      {stat.value}
                    </p>
                    <p className="text-base text-gray-800 dark:text-card-foreground">
                      {stat.label}
                    </p>
                  </CardHeader>
                </li>
              </Card>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
