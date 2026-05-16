import { ViewMenuButton } from './ViewMenuButton';
import { useMenu } from '~/context/MenuContext';

export function QuickMenu() {
  const { isOpen, setIsOpen, openMenu, closeMenu } = useMenu();

  return (
    <>
      <ViewMenuButton
        isOpen={isOpen}
        onClick={() => setIsOpen(true)}
        onMouseEnter={openMenu}
        onMouseLeave={closeMenu}
      />
    </>
  );
}
