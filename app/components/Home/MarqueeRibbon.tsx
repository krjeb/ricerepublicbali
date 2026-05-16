import { cn } from '~/lib/utils';

export function MarqueeRibbon() {
  const phrases = ['COOKING 24/7', 'ALL DAY', 'ALL NIGHT'];

  return (
    <div className="md:border-y-1.5 relative z-20 flex h-16 w-full items-center overflow-hidden border-y-4 border-black bg-[#fe6305] md:h-14 md:py-2">
      <div className="animate-marquee-right flex translate-y-1.5 whitespace-nowrap md:translate-y-0 md:gap-2">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="flex items-center md:gap-2">
            {phrases.map((phrase, j) => (
              <div key={j} className="flex items-center md:gap-2">
                {/* COOKING 24/7, ALL DAY, ALL NIGHT */}
                <span
                  key={j}
                  className={cn(
                    'font-lazydog text-rrb-yellow flex items-center px-2 tracking-[0.125em] uppercase',
                    'text-[26px] [-webkit-text-stroke:5px_black] md:text-[22px] md:tracking-widest md:[-webkit-text-stroke:4px_black]'
                  )}
                  style={{ paintOrder: 'stroke fill' }}
                >
                  {phrase}
                </span>

                {/* DOT */}
                <span
                  key={j}
                  className={cn(
                    'font-lazydog text-rrb-yellow flex items-center px-2 tracking-[0.125em] uppercase',
                    'text-[26px] [-webkit-text-stroke:5px_black] md:text-[22px] md:tracking-widest md:[-webkit-text-stroke:4px_black]'
                  )}
                  style={{ paintOrder: 'stroke fill' }}
                >
                  •
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
