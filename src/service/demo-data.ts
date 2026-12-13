/* eslint-disable camelcase */
import { POINTS_TYPES } from '../const';
import type { Destination } from '../types/destination-type';
import type { Offer } from '../types/offer-type';
import type { ServerPoint } from '../types/point-type';

export const DEMO_DESTINATIONS: Destination[] = [
  {
    id: 'amsterdam',
    name: 'Amsterdam',
    description: 'Explore the canals, bridges and museums of Amsterdam.',
    pictures: [{ src: 'img/photos/1.jpg', description: 'A view from the trip' }],
  },
  {
    id: 'paris',
    name: 'Paris',
    description: 'Walk along the Seine and spend an afternoon at a museum.',
    pictures: [{ src: 'img/photos/2.jpg', description: 'Travel inspiration' }],
  },
  {
    id: 'geneva',
    name: 'Geneva',
    description: 'Take a lakeside walk and enjoy a relaxed evening in Geneva.',
    pictures: [{ src: 'img/photos/3.jpg', description: 'A stop along the route' }],
  },
];

export const DEMO_OFFERS: Offer[] = POINTS_TYPES.map((type) => ({
  type,
  offers: [
    { id: `${type}-comfort`, title: 'Upgrade to comfort', price: 30 },
    { id: `${type}-meal`, title: 'Add a meal', price: 15 },
  ],
}));

export function createDemoPoints(): ServerPoint[] {
  const date = (offset: number, hour: number) => {
    const value = new Date();
    value.setDate(value.getDate() + offset);
    value.setHours(hour, 0, 0, 0);
    return value.toISOString();
  };

  return [
    {
      id: 'demo-1',
      type: 'flight',
      destination: 'amsterdam',
      date_from: date(-1, 9),
      date_to: date(-1, 12),
      base_price: 180,
      is_favorite: false,
      offers: ['flight-comfort'],
    },
    {
      id: 'demo-2',
      type: 'check-in',
      destination: 'amsterdam',
      date_from: date(-1, 14),
      date_to: date(1, 11),
      base_price: 140,
      is_favorite: true,
      offers: [],
    },
    {
      id: 'demo-3',
      type: 'train',
      destination: 'paris',
      date_from: date(1, 12),
      date_to: date(1, 16),
      base_price: 85,
      is_favorite: false,
      offers: ['train-meal'],
    },
    {
      id: 'demo-4',
      type: 'sightseeing',
      destination: 'paris',
      date_from: date(2, 10),
      date_to: date(2, 13),
      base_price: 35,
      is_favorite: true,
      offers: [],
    },
    {
      id: 'demo-5',
      type: 'train',
      destination: 'geneva',
      date_from: date(3, 9),
      date_to: date(3, 12),
      base_price: 95,
      is_favorite: false,
      offers: [],
    },
  ];
}
