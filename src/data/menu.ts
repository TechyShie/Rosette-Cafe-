export type MenuCategoryId =
  | 'coffee'
  | 'tea'
  | 'baked'
  | 'breakfast'
  | 'signatures';

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  category: MenuCategoryId;
  price: number;
  image?: string;
};

export type MenuCategory = {
  id: MenuCategoryId;
  number: string;
  tabLabel: string;
  title: string;
  titleAccent: string;
  blurb: string;
  items: MenuItem[];
};

type MenuItemInput = Omit<MenuItem, 'category'>;
type MenuCategoryInput = Omit<MenuCategory, 'items'>;

function createCategory(
  category: MenuCategoryInput,
  items: MenuItemInput[],
): MenuCategory {
  return {
    ...category,
    items: items.map((item) => ({ ...item, category: category.id })),
  };
}

export const formatPrice = (price: number) =>
  `KSh ${price.toLocaleString('en-KE')}`;

export const menuImage = (item: MenuItem) =>
  item.image ? `/images/menu/${item.image}` : null;

export const menu: MenuCategory[] = [
  createCategory(
    {
      id: 'coffee',
      number: '01',
      tabLabel: 'Coffee & Espresso',
      title: 'Coffee',
      titleAccent: '& espresso.',
      blurb: 'Brewed slowly, poured with care.',
    },
    [
      { id: 'espresso', name: 'Espresso', description: 'Rich, bold single shot', price: 250 },
      { id: 'americano', name: 'Americano', description: 'Espresso with hot water', price: 300 },
      { id: 'cappuccino', name: 'Cappuccino', description: 'Espresso, milk and soft foam', price: 380, image: 'cappuccino.jpg' },
      { id: 'cafe-latte', name: 'Café Latte', description: 'Smooth and creamy', price: 400 },
      { id: 'flat-white', name: 'Flat White', description: 'Velvety milk, double espresso', price: 380 },
      { id: 'mocha', name: 'Mocha', description: 'Chocolate meets espresso', price: 450 },
      { id: 'caramel-latte', name: 'Caramel Latte', description: 'Sweet caramel and espresso', price: 480 },
      { id: 'vanilla-iced-latte', name: 'Vanilla Iced Latte', description: 'Chilled, smooth and sweet', price: 480 },
    ],
  ),
  createCategory(
    {
      id: 'tea',
      number: '02',
      tabLabel: 'Tea & Other Sips',
      title: 'Tea',
      titleAccent: '& other sips.',
      blurb: 'For the quieter, cosier moments.',
    },
    [
      { id: 'kenyan-chai', name: 'Kenyan Chai', description: 'Traditional spiced milk tea', price: 250 },
      { id: 'earl-grey', name: 'Earl Grey', description: 'Fragrant black tea', price: 300 },
      { id: 'chamomile-tea', name: 'Chamomile Tea', description: 'A calming herbal infusion', price: 300 },
      { id: 'matcha-latte', name: 'Matcha Latte', description: 'Earthy Japanese green tea', price: 500 },
      { id: 'iced-hibiscus-tea', name: 'Iced Hibiscus Tea', description: 'Refreshing floral drink', price: 350 },
      { id: 'classic-hot-chocolate', name: 'Classic Hot Chocolate', description: 'Rich and comforting', price: 400 },
    ],
  ),
  createCategory(
    {
      id: 'baked',
      number: '03',
      tabLabel: 'Freshly Baked',
      title: 'Freshly',
      titleAccent: 'baked.',
      blurb: 'Out of the oven, into your day.',
    },
    [
      { id: 'butter-croissant', name: 'Butter Croissant', description: 'Golden, flaky and buttery', price: 300 },
      { id: 'almond-croissant', name: 'Almond Croissant', description: 'Filled with almond cream', price: 450, image: 'almond-croissant.jpg' },
      { id: 'cinnamon-roll', name: 'Cinnamon Roll', description: 'Soft with sweet cinnamon glaze', price: 350 },
      { id: 'blueberry-muffin', name: 'Blueberry Muffin', description: 'Tender and bursting with berries', price: 300 },
      { id: 'chocolate-brownie', name: 'Chocolate Brownie', description: 'Rich, fudgy chocolate goodness', price: 350 },
      { id: 'banana-bread', name: 'Banana Bread', description: 'Soft, moist and homemade-style', price: 280 },
    ],
  ),
  createCategory(
    {
      id: 'breakfast',
      number: '04',
      tabLabel: 'Breakfast & Light Bites',
      title: 'Breakfast',
      titleAccent: '& light bites.',
      blurb: "For when a coffee isn't quite enough.",
    },
    [
      { id: 'avocado-toast', name: 'Avocado Toast', description: 'Sourdough, avocado and herbs', price: 550 },
      { id: 'chicken-panini', name: 'Chicken Panini', description: 'Grilled chicken and melted cheese', price: 650 },
      { id: 'classic-club-sandwich', name: 'Classic Club Sandwich', description: 'Chicken, lettuce and tomato', price: 600 },
      { id: 'berry-pancakes', name: 'Berry Pancakes', description: 'Fluffy pancakes with fresh berries', price: 550 },
      { id: 'breakfast-croissant', name: 'Breakfast Croissant', description: 'Egg, cheese and fresh greens', price: 500 },
    ],
  ),
  createCategory(
    {
      id: 'signatures',
      number: '05',
      tabLabel: 'Rosette Signatures',
      title: 'Rosette',
      titleAccent: 'signatures.',
      blurb: 'Our little originals, found only here.',
    },
    [
      { id: 'rosette-rose-latte', name: 'Rosette Rose Latte', description: 'Espresso, vanilla and a delicate rose note', price: 520, image: 'rosette-rose-latte.jpg' },
      { id: 'honey-and-hush', name: 'Honey & Hush', description: 'Espresso, honey and a hint of cinnamon', price: 480 },
      { id: 'cloud-nine', name: 'Cloud Nine', description: 'Iced white chocolate mocha with creamy milk', price: 520 },
      { id: 'blushing-matcha', name: 'Blushing Matcha', description: 'Strawberry and smooth matcha layers', price: 550 },
    ],
  ),
];
