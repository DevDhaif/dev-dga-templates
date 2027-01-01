import type { ReactNode } from 'react';

interface SectionHeadProps {
  id: string;
  title: string;
  icon?: ReactNode;
  description?: string;
  action?: ReactNode;
  descriptionClassName?: string;
}

export function SectionHead({
  id,
  title,
  icon,
  description,
  action,
  descriptionClassName = 'max-w-paragraph',
}: SectionHeadProps) {
  return (
    <div className="grid gap-6">
      <div className="flex items-center justify-between gap-8">
        <h2
          id={id}
          className="flex min-w-0 flex-1 items-center gap-5 max-md:gap-2.5 text-display-sm font-bold text-ink"
        >
          {icon}
          {title}
        </h2>
        {action}
      </div>
      {description ? (
        <p className={`text-base text-ink ${descriptionClassName}`}>{description}</p>
      ) : null}
    </div>
  );
}
