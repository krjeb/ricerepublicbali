import { cn } from '~/lib/utils';

interface PrevCursorProps {
  isVisible: boolean;
  position: { x: number; y: number };
}

export const PrevCursor = ({ isVisible, position }: PrevCursorProps) => {
  return (
    <div
      className={cn(
        'font-lazydog bg-rrb-yellow pointer-events-none fixed z-110 flex h-15 w-25 flex-col items-center justify-center border-2 border-black text-center text-xl leading-none font-medium text-black',
        'shadow-[-4px_0px_black] transition-opacity duration-200',
        isVisible ? 'opacity-100' : 'opacity-0'
      )}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        transform: 'translate(-50%, -50%)',
      }}
    >
      Prev
    </div>
  );
};
