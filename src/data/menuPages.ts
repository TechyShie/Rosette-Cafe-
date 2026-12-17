import type { MenuCategoryId } from './menu';

export type Hotspot = {
  itemId: string;
  top: number;
  left: number;
  width: number;
  height: number;
};

export type MenuPageDef = {
  id: string;
  categoryId: MenuCategoryId;
  title: string;
  src: string;
  hotspots: Hotspot[];
};

export const menuPages: MenuPageDef[] = [
  {
    id: 'coffee',
    categoryId: 'coffee',
    title: 'Coffee & Espresso',
    src: '/images/menu-pages/coffee.webp',
    hotspots: [
      { itemId: 'espresso', top: 27.67, left: 6.25, width: 77.34, height: 6.51 },
      { itemId: 'americano', top: 35.55, left: 6.05, width: 77.64, height: 6.25 },
      { itemId: 'cappuccino', top: 43.23, left: 6.35, width: 77.25, height: 6.64 },
      { itemId: 'cafe-latte', top: 50.65, left: 6.35, width: 77.25, height: 6.32 },
      { itemId: 'flat-white', top: 58.01, left: 6.45, width: 77.15, height: 6.71 },
      { itemId: 'mocha', top: 65.62, left: 6.35, width: 77.34, height: 6.32 },
      { itemId: 'caramel-latte', top: 73.5, left: 6.35, width: 77.34, height: 6.32 },
      { itemId: 'vanilla-iced-latte', top: 81.05, left: 6.35, width: 77.25, height: 6.32 },
    ],
  },
  {
    id: 'tea',
    categoryId: 'tea',
    title: 'Tea & Other Sips',
    src: '/images/menu-pages/tea.webp',
    hotspots: [
      { itemId: 'kenyan-chai', top: 28.58, left: 8.89, width: 76.76, height: 6.32 },
      { itemId: 'earl-grey', top: 36.78, left: 8.79, width: 76.86, height: 6.84 },
      { itemId: 'chamomile-tea', top: 44.92, left: 8.79, width: 76.86, height: 6.84 },
      { itemId: 'matcha-latte', top: 53.26, left: 8.89, width: 76.76, height: 6.77 },
      { itemId: 'iced-hibiscus-tea', top: 61.52, left: 8.89, width: 76.76, height: 6.77 },
      { itemId: 'classic-hot-chocolate', top: 69.92, left: 8.89, width: 76.76, height: 6.71 },
    ],
  },
  {
    id: 'baked',
    categoryId: 'baked',
    title: 'Freshly Baked',
    src: '/images/menu-pages/baked.webp',
    hotspots: [
      { itemId: 'butter-croissant', top: 32.88, left: 17.48, width: 72.56, height: 6.58 },
      { itemId: 'almond-croissant', top: 40.89, left: 17.48, width: 72.56, height: 6.45 },
      { itemId: 'cinnamon-roll', top: 49.02, left: 17.58, width: 72.46, height: 6.9 },
      { itemId: 'blueberry-muffin', top: 57.03, left: 17.68, width: 72.36, height: 7.03 },
      { itemId: 'chocolate-brownie', top: 65.23, left: 17.58, width: 72.46, height: 7.03 },
      { itemId: 'banana-bread', top: 73.44, left: 17.68, width: 72.36, height: 6.9 },
    ],
  },
  {
    id: 'filling',
    categoryId: 'breakfast',
    title: 'Something More Filling',
    src: '/images/menu-pages/filling.webp',
    hotspots: [
      { itemId: 'avocado-toast', top: 32.94, left: 16.6, width: 73.44, height: 6.77 },
      { itemId: 'chicken-panini', top: 41.21, left: 16.89, width: 73.14, height: 6.45 },
      { itemId: 'classic-club-sandwich', top: 49.28, left: 16.89, width: 73.24, height: 6.38 },
      { itemId: 'berry-pancakes', top: 57.23, left: 17.09, width: 73.05, height: 6.84 },
      { itemId: 'breakfast-croissant', top: 65.17, left: 17.09, width: 73.05, height: 6.9 },
    ],
  },
  {
    id: 'signatures',
    categoryId: 'signatures',
    title: 'Rosette Signatures',
    src: '/images/menu-pages/signatures.webp',
    hotspots: [
      { itemId: 'rosette-rose-latte', top: 37.3, left: 8.11, width: 79.79, height: 6.9 },
      { itemId: 'honey-and-hush', top: 46.48, left: 8.4, width: 79.49, height: 7.29 },
      { itemId: 'cloud-nine', top: 55.73, left: 8.3, width: 79.59, height: 7.16 },
      { itemId: 'blushing-matcha', top: 64.97, left: 8.4, width: 66.7, height: 7.1 },
    ],
  },
];
