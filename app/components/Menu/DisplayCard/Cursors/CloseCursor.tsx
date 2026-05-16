import { cn } from '~/lib/utils';

interface CloseCursorProps {
  isVisible: boolean;
  position: { x: number; y: number };
}

export const CloseCursor = ({ isVisible, position }: CloseCursorProps) => {
  return (
    <div
      className={cn(
        'font-lazydog bg-rrb-yellow pointer-events-none fixed z-110 flex h-25 w-25 flex-col items-center justify-center rounded-full border-2 border-black text-center text-xl leading-none font-medium text-black',
        'shadow-[-4px_4px_black] transition-opacity duration-200',
        isVisible ? 'opacity-100' : 'opacity-0'
      )}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        transform: 'translate(-50%, -50%)',
      }}
    >
      <div className="pb-1 text-center">
        Click
        <br />
        to
        <br />
        close
      </div>
    </div>
  );
};
