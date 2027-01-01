import type { ReactNode } from 'react';

interface SlidePeeksProps {
  index: number;
  count: number;
  children: ReactNode;
}

export function SlidePeeks({ index, count, children }: SlidePeeksProps) {
  return (
    <>
      {index === 0 && (
        <div inert className="absolute inset-y-0 inset-e-full me-4 w-full">
          {children}
        </div>
      )}
      {index === count - 1 && (
        <div inert className="absolute inset-y-0 inset-s-full ms-4 w-full">
          {children}
        </div>
      )}
    </>
  );
}
