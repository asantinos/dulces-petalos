// @vitest-environment node
// Server code: runs in Node instead of the jsdom environment set in vitest.config.mts.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createApiProductRepository, getProductRepository } from './apiProductRepository';

const BASE_URL = 'https://api.test/v1';
const FETCH_OPTIONS = { next: { revalidate: 3600 } };

const orchid = {
  id: 'ZmGrkLRPXOTpxsU4jjAcv',
  name: 'Orquídea',
  binomialName: 'Ophrys tenthredinifera',
  price: 4.95,
  imgUrl: 'https://dulces-petalos.jakala.es/images/ophrysTenthredinifera.jpeg',
  wateringsPerWeek: 1,
  fertilizerType: 'phosphorus',
  heightInCm: 30,
};

const damaskRose = {
  id: 'ND1elEt4nqZrCeFflDUZ2',
  name: 'Rosa de damasco',
  binomialName: 'Rosa damascena',
  price: 10.5,
  imgUrl: 'https://dulces-petalos.jakala.es/images/rosaDamascena.jpeg',
  wateringsPerWeek: 3,
  fertilizerType: 'nitrogen',
  heightInCm: 180,
};

// Replaces the global fetch in every test (see beforeEach), so no test calls the real API.
const fetchMock = vi.fn<typeof fetch>();

// Fake API responses. Like the real API, errors such as 404 come as plain text, not JSON.
function jsonResponse(body: unknown) {
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
}

function textResponse(status: number, body: string) {
  return new Response(body, { status, headers: { 'Content-Type': 'text/plain' } });
}

const repository = createApiProductRepository(BASE_URL);

beforeEach(() => {
  vi.stubGlobal('fetch', fetchMock);
});

// After each test: clears fetchMock and restores the real fetch, the environment variables and the
// console.error spy.
afterEach(() => {
  fetchMock.mockReset();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe('findAll', () => {
  it('requests the product list and revalidates it every hour', async () => {
    fetchMock.mockResolvedValue(jsonResponse([]));

    await repository.findAll();

    expect(fetchMock).toHaveBeenCalledWith(`${BASE_URL}/product`, FETCH_OPTIONS);
  });

  it('returns the products', async () => {
    fetchMock.mockResolvedValue(jsonResponse([orchid, damaskRose]));

    await expect(repository.findAll()).resolves.toEqual([orchid, damaskRose]);
  });

  it('discards an invalid product and returns the rest', async () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});
    const invalidProduct = { ...damaskRose, fertilizerType: 'potassium' };
    fetchMock.mockResolvedValue(jsonResponse([orchid, invalidProduct]));

    await expect(repository.findAll()).resolves.toEqual([orchid]);
    expect(consoleError).toHaveBeenCalledOnce();
  });

  it('throws when the API responds with an error', async () => {
    fetchMock.mockResolvedValue(textResponse(500, 'Internal Server Error'));

    await expect(repository.findAll()).rejects.toThrow('500');
  });

  it('throws when the response is not a list', async () => {
    fetchMock.mockResolvedValue(jsonResponse({ products: [orchid] }));

    await expect(repository.findAll()).rejects.toThrow('not a list');
  });

  it('throws when the request fails', async () => {
    fetchMock.mockRejectedValue(new TypeError('fetch failed'));

    await expect(repository.findAll()).rejects.toThrow('fetch failed');
  });
});

describe('findById', () => {
  it('requests the product by id and revalidates it every hour', async () => {
    fetchMock.mockResolvedValue(jsonResponse(orchid));

    await repository.findById(orchid.id);

    expect(fetchMock).toHaveBeenCalledWith(`${BASE_URL}/product/${orchid.id}`, FETCH_OPTIONS);
  });

  it('encodes the id in the URL', async () => {
    fetchMock.mockResolvedValue(textResponse(404, 'Not Found'));

    await repository.findById('a/b?c');

    expect(fetchMock).toHaveBeenCalledWith(`${BASE_URL}/product/a%2Fb%3Fc`, FETCH_OPTIONS);
  });

  it('returns the product', async () => {
    fetchMock.mockResolvedValue(jsonResponse(orchid));

    await expect(repository.findById(orchid.id)).resolves.toEqual(orchid);
  });

  it('returns null when the product does not exist', async () => {
    fetchMock.mockResolvedValue(textResponse(404, 'Not Found'));

    await expect(repository.findById('does-not-exist')).resolves.toBeNull();
  });

  it('throws when the API responds with another error', async () => {
    fetchMock.mockResolvedValue(textResponse(500, 'Internal Server Error'));

    await expect(repository.findById(orchid.id)).rejects.toThrow('500');
  });

  it('throws when the product is not valid', async () => {
    fetchMock.mockResolvedValue(jsonResponse({ ...orchid, price: '4.95' }));

    await expect(repository.findById(orchid.id)).rejects.toThrow('"price"');
  });

  it('throws when the request fails', async () => {
    fetchMock.mockRejectedValue(new TypeError('fetch failed'));

    await expect(repository.findById(orchid.id)).rejects.toThrow('fetch failed');
  });
});

describe('getProductRepository', () => {
  it('uses the API URL from API_BASE_URL', async () => {
    vi.stubEnv('API_BASE_URL', 'https://env.test/v1');
    fetchMock.mockResolvedValue(jsonResponse([]));

    await getProductRepository().findAll();

    expect(fetchMock).toHaveBeenCalledWith('https://env.test/v1/product', FETCH_OPTIONS);
  });

  it('throws when API_BASE_URL is not set', () => {
    vi.stubEnv('API_BASE_URL', undefined);

    expect(() => getProductRepository()).toThrow('API_BASE_URL');
  });
});
