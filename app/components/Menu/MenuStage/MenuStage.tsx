import { menuData, type MenuItem } from '../menu.data';
import { DesktopStage } from './DesktopStage';
import { MobileStage } from './MobileStage';

interface MenuStageProps {
  selectedCategory: string;
  onMobilePositionChange?: (position: string) => void;
}

export const MenuStage = ({
  selectedCategory,
  onMobilePositionChange,
}: MenuStageProps) => {
  return (
    <>
      {/* MOBILE */}
      <div className="block md:hidden">
        <MobileStage
          items={menuData}
          selectedCategory={selectedCategory}
          onPositionChange={onMobilePositionChange}
        />
      </div>

      {/* DESKTOP */}
      <div className="hidden md:block">
        <DesktopStage items={menuData} selectedCategory={selectedCategory} />
      </div>
    </>
  );
};
