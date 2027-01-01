interface FdArtProps {
  src: string;
  className: string;
  label?: string;
}

export function FdArt({ src, className, label }: FdArtProps) {
  return (
    <span
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={`block bg-current ${className}`}
      style={{ maskImage: `url("${src}")` }}
    />
  );
}
