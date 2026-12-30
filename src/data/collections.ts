import { colors } from '../theme';

export type Collection = {
  title: string;
  imageUrl: string;
  route: string;
  // Sampled from the paper backdrop in each collection's photo
  color: string;
  tint: string;
};

const IMAGE_BASE =
  'https://res.cloudinary.com/dqkli4cq0/image/upload';

export const collections: Collection[] = [
  {
    title: 'crusade',
    imageUrl: `${IMAGE_BASE}/v1714163315/star-purple_ds4wta.jpg`,
    route: '/shop/crusade',
    color: '#a6a8da',
    tint: colors.neutral,
  },
  {
    title: 'hunting',
    imageUrl: `${IMAGE_BASE}/v1714163315/wise-skull-pink_egwtte.jpg`,
    route: '/shop/hunting',
    color: '#e560b0',
    tint: colors.neutral,
  },
  {
    title: 'witching',
    imageUrl: `${IMAGE_BASE}/v1714163314/witching-hour-purple_velrj9.jpg`,
    route: '/shop/witching',
    color: '#c0beed',
    tint: colors.neutral,
  },
];

export const findCollection = (title: string) =>
  collections.find(
    (collection) => collection.title === title.toLowerCase()
  );

export const getTint = (title: string) =>
  findCollection(title)?.tint ?? colors.neutral;
