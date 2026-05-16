import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { type MenuItem } from '../menu.data';
import { ThumbnailCard } from './ThumbnailCard';
import { DisplayCard } from '../DisplayCard';

interface DesktopStageProps {
  items: MenuItem[];
  selectedCategory: string;
}

export const DesktopStage = ({
  items,
  selectedCategory,
}: DesktopStageProps) => {
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  const filteredItems = items.filter(
    (item) => item.category.toLowerCase() === selectedCategory.toLowerCase()
  );

  return (
    <div className="w-full px-20 py-10">
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedCategory}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="grid grid-cols-1 gap-8 md:grid-cols-3"
        >
          {filteredItems.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <ThumbnailCard
                item={item}
                onClick={() => setSelectedItem(item)}
              />
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      {selectedItem && (
        <DisplayCard
          item={selectedItem}
          allItems={filteredItems}
          onClose={() => setSelectedItem(null)}
        />
      )}
    </div>
  );
};
