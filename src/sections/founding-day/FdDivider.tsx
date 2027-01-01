export function FdDivider({ src }: { src: string }) {
  return (
    <div className="flex justify-center overflow-clip">
      <img className="max-w-none opacity-30 dark:invert" src={src} alt="" />
    </div>
  );
}
