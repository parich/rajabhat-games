import type { University } from '../types/games';

interface UniversityCrestProps {
  university: University;
  size?: 'sm' | 'md' | 'lg';
}

export function UniversityCrest({ university, size = 'md' }: UniversityCrestProps) {
  const dimensions =
    size === 'sm'
      ? 'h-8 w-8 text-[10px]'
      : size === 'lg'
        ? 'h-12 w-12 text-xs'
        : 'h-10 w-10 text-[11px]';

  return (
    <div
      className={`relative inline-flex shrink-0 items-center justify-center rounded-xl font-display font-bold tracking-tight select-none ${dimensions}`}
      style={{
        backgroundColor: university.primaryColor,
        color: '#FFFFFF',
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 40 40"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
        fill="none"
      >
        <path
          d="M20 4L34 11V24C34 31 27.5 35.5 20 37.5C12.5 35.5 6 31 6 24V11L20 4Z"
          stroke={university.accentColor}
          strokeWidth="2"
        />
      </svg>
      <span className="relative z-10 leading-none">{university.code}</span>
    </div>
  );
}
