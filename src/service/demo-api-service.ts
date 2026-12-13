/* eslint-disable camelcase */
import PointsApiService from './point-api-service';
import type ApiService from '../framework/api-service';
import type { ServerPoint } from '../types/point-type';
import { createDemoPoints, DEMO_DESTINATIONS, DEMO_OFFERS } from './demo-data';

const STORAGE_KEY = 'big-trip-demo-v1';

const isPoint = (value: unknown): value is ServerPoint => {
  if (!value || typeof value !== 'object') {
    return false;
  }
  const point = value as ServerPoint;
  const availableOffers = DEMO_OFFERS.find((offer) => offer.type === point.type)?.offers;
  return (
    typeof point.id === 'string' &&
    point.id.length > 0 &&
    Number.isInteger(point.base_price) &&
    point.base_price > 0 &&
    point.base_price < 100000 &&
    typeof point.is_favorite === 'boolean' &&
    typeof point.date_from === 'string' &&
    Number.isFinite(Date.parse(point.date_from)) &&
    typeof point.date_to === 'string' &&
    Date.parse(point.date_to) > Date.parse(point.date_from) &&
    DEMO_DESTINATIONS.some((destination) => destination.id === point.destination) &&
    availableOffers !== undefined &&
    Array.isArray(point.offers) &&
    point.offers.every((id) => availableOffers.some((offer) => offer.id === id))
  );
};

export default class DemoApiService extends PointsApiService {
  #points: ServerPoint[];

  constructor() {
    super('', '');
    this.#points = createDemoPoints();
    try {
      const stored: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null');
      if (Array.isArray(stored) && stored.every(isPoint) && new Set(stored.map((point) => point.id)).size === stored.length) {
        this.#points = stored;
      }
    } catch {
      // Unavailable storage or invalid saved data leaves the sample trip usable.
    }
  }

  async _load({ url, method = 'GET', body }: Parameters<ApiService['_load']>[0]): Promise<Response> {
    const [resource, id] = url.split('/');
    const json = (value: unknown) => new Response(JSON.stringify(value), { headers: { 'Content-Type': 'application/json' } });
    if (method === 'GET') {
      switch (resource) {
        case 'destinations':
          return json(DEMO_DESTINATIONS);
        case 'offers':
          return json(DEMO_OFFERS);
        case 'points':
          return json(this.#points);
        default:
          throw new Error('Unknown resource');
      }
    }
    if (resource !== 'points' || (method !== 'POST' && !this.#points.some((point) => point.id === id))) {
      throw new Error('Event not found');
    }
    if (method === 'DELETE') {
      this.#save(this.#points.filter((point) => point.id !== id));
      return new Response(null, { status: 204 });
    }
    const point = { ...JSON.parse(String(body)), id: method === 'POST' ? crypto.randomUUID() : id };
    if (!isPoint(point)) {
      throw new Error('Invalid event');
    }
    this.#save(method === 'POST' ? [...this.#points, point] : this.#points.map((item) => (item.id === id ? point : item)));
    return json(point);
  }

  #save(points: ServerPoint[]) {
    // Do not report a successful save if browser storage is full or disabled.
    localStorage.setItem(STORAGE_KEY, JSON.stringify(points));
    this.#points = points;
  }
}
