import { cn } from '~/lib/utils';

interface CircularTextProps {
  onClick: () => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  className?: string;
  text: string;
  imgSrc: string;
  imgAlt: string;
}

export const CircularText = ({
  onClick,
  onMouseEnter,
  onMouseLeave,
  className,
  text,
  imgSrc,
  imgAlt,
}: CircularTextProps) => {
  // 1. Increase radius slightly to push text outside the border
  const radius = 115;
  const viewBox = 250; // Increase viewBox to accommodate larger radius
  const center = viewBox / 2;
  const pathId = `circlePath-${text.replace(/\s+/g, '-').toLowerCase()}`;

  return (
    <button
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={cn('relative overflow-visible rounded-full', className)}
      type="button"
    >
      {/* Dish Image */}
      <img
        src={imgSrc}
        alt={imgAlt}
        className="relative z-10 h-full w-full scale-138 rounded-full object-cover"
      />

      <svg
        viewBox={`0 0 ${viewBox} ${viewBox}`}
        className="absolute -inset-6 z-0 h-[calc(100%+3rem)] w-[calc(100%+3rem)] -rotate-90"
      >
        <defs>
          <path
            id={pathId}
            d={`M ${center}, ${center} m -${radius}, 0 a ${radius},${radius} 0 1,1 ${radius * 2},0 a ${radius},${radius} 0 1,1 -${radius * 2},0`}
          />
        </defs>

        <text className="font-lazydog fill-rrb-yellow text-[8px]">
          <textPath xlinkHref={`#${pathId}`} startOffset="0%">
            {text} • {text} • {text} • {text} • {text} • {text} • {text} •{' '}
            {text}• {text} • {text} • {text} • {text} • {text} • {text} •
          </textPath>
          <animateTransform
            attributeName="transform"
            attributeType="XML"
            type="rotate"
            from={`0 ${center} ${center}`}
            to={`360 ${center} ${center}`}
            dur="20s"
            repeatCount="indefinite"
          />
        </text>
      </svg>
    </button>
  );
};
