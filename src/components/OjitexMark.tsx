interface OjitexMarkProps {
  className?: string;
  inverted?: boolean;
}

export function OjitexMark({ className = 'w-7 h-7', inverted = false }: OjitexMarkProps) {
  const ringColor = inverted ? '#9DB8E8' : '#274E91';
  const fillColor = inverted ? '#FFFFFF' : '#274E91';

  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="16"
        cy="16"
        r="14"
        stroke={ringColor}
        strokeWidth="2.2"
      />
      <path
        d="M7.5 11.2 C12.5 8.8, 19.5 8.8, 24.5 11.2 L23.4 13.9 C19.3 12.1, 17.8 12.6, 17.8 15.2 L17.8 25.2 L14.2 25.2 L14.2 15.2 C14.2 12.6, 12.7 12.1, 8.6 13.9 Z"
        fill={fillColor}
      />
    </svg>
  );
}
