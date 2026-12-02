interface OjitexMarkProps {
  className?: string;
  inverted?: boolean;
}

export function OjitexMark({ className = 'w-7 h-7', inverted = false }: OjitexMarkProps) {
  return (
    <img
      src="/assets/aistudio/ojitextachnen_9a8de8cb.png"
      alt=""
      aria-hidden="true"
      referrerPolicy="no-referrer"
      className={`${className} object-contain select-none ${
        inverted ? 'rounded-full bg-white p-[2px] ring-1 ring-white/25' : ''
      }`}
    />
  );
}
