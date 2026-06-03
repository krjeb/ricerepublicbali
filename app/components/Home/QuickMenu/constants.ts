import RecommendImg from '../../../assets/images/categories/recommend.webp';
import SpicyImg from '../../../assets/images/categories/spicy.webp';
import VegetarianImg from '../../../assets/images/categories/vegetarian.webp';
import FriedRiceImg from '../../../assets/images/categories/fried-rice.webp';
import NoodlesImg from '../../../assets/images/categories/noodles.webp';
import PadThaiImg from '../../../assets/images/categories/pad-thai.webp';
import StirFryImg from '../../../assets/images/categories/stir-fry.webp';
import ChowMeinImg from '../../../assets/images/categories/chow-mein.webp';

// prettier-ignore
export interface MenuCategory {
  label   : string;
  imageSrc: string;
  href    : string;
}

// prettier-ignore
export const MENU_CATEGORIES: MenuCategory[] = [
  { label: 'Recommend',    imageSrc: RecommendImg,    href: 'recommended' },
  { label: 'Spicy',        imageSrc: SpicyImg,        href: 'spicy' },
  { label: 'Vegetarian',   imageSrc: VegetarianImg,   href: 'vegetarian' },
  { label: 'Fried Rice',   imageSrc: FriedRiceImg,    href: 'fried-rice' },
  { label: 'Noodles',      imageSrc: NoodlesImg,      href: 'noodles' },
  { label: 'Pad Thai',     imageSrc: PadThaiImg,      href: 'pad-thai' },
  { label: 'Stir Fry',     imageSrc: StirFryImg,      href: 'stir-fry' },
  { label: 'Chow Mein',    imageSrc: ChowMeinImg,     href: 'chow-mein' },
];
