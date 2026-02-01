
import { Category, Product } from './types';

export const CATEGORIES: Category[] = [
  { id: 'ignite-mix', name: 'IGNITE MIX', subtitle: '40.000 puffs' },
  { id: 'ignite-ice', name: 'IGNITE ICE', subtitle: '40.000 puffs' },
  { id: 'ignite-v300', name: 'IGNITE V300', subtitle: '30.000 puffs' },
  { id: 'ignite-v250', name: 'IGNITE V250', subtitle: '25.000 puffs' }
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Banana Ice',
    description: 'Banana doce com toque refrescante de mentol.',
    price: 189.90,
    puffs: '40.000 Puffs',
    image: 'https://picsum.photos/seed/banana/200/200',
    categoryId: 'ignite-mix',
    nicotineWarning: 'Contém Nicotina 5%'
  },
  {
    id: 'p2',
    name: 'Strawberry Ice',
    description: 'Morango suculento com gelo intenso.',
    price: 189.90,
    puffs: '40.000 Puffs',
    image: 'https://picsum.photos/seed/strawberry/200/200',
    categoryId: 'ignite-mix',
    nicotineWarning: 'Contém Nicotina 5%'
  },
  {
    id: 'p3',
    name: 'Blueberry Raspberry',
    description: 'Mix de frutas silvestres explosivo.',
    price: 169.90,
    puffs: '30.000 Puffs',
    image: 'https://picsum.photos/seed/berry/200/200',
    categoryId: 'ignite-v300',
    nicotineWarning: 'Contém Nicotina 5%'
  },
  {
    id: 'p4',
    name: 'Watermelon Gummy',
    description: 'Goma de melancia doce e viciante.',
    price: 159.90,
    puffs: '25.000 Puffs',
    image: 'https://picsum.photos/seed/watermelon/200/200',
    categoryId: 'ignite-v250',
    nicotineWarning: 'Contém Nicotina 3%'
  },
  {
    id: 'p5',
    name: 'Grape Ice',
    description: 'Uva roxa selecionada com toque ice.',
    price: 189.90,
    puffs: '40.000 Puffs',
    image: 'https://picsum.photos/seed/grape/200/200',
    categoryId: 'ignite-ice',
    nicotineWarning: 'Contém Nicotina 5%'
  }
];
