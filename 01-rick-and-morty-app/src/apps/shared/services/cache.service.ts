import CacheError from '../errors/cacheError';
import { Persistence } from '../errors/cacheError';

type GetDataParams<T> = {
  data: T;
  key: string;
};

const errorReference: string = 'cache-service';

export function getObjectDataPermanentCached<T>(key: string): T | undefined {
  const dataCached = localStorage.getItem(key);

  if (dataCached === null || dataCached === 'undefined') return undefined;

  try {
    const serializerData: T = JSON.parse(dataCached);
    return serializerData;
  } catch (e) {
    console.error(e);
    localStorage.removeItem(key);
    return undefined;
  }
}

export function getObjectDataTemporalCached<T>(key: string): T | undefined {
  const dataCached = sessionStorage.getItem(key);

  if (dataCached === null || dataCached === 'undefined') return undefined;

  try {
    const serializerData: T = JSON.parse(dataCached);
    return serializerData;
  } catch (e) {
    sessionStorage.removeItem(key);
    throw new CacheError(
      { ...(e as Error) }.message,
      errorReference,
      Persistence.TEMPORAL
    );
  }
}

export function getStringDataPermanentCached(key: string): string | undefined {
  const dataCached = localStorage.getItem(key);

  if (dataCached === null || dataCached === 'undefined') return undefined;

  return dataCached;
}

export function getStringDataTemporalCached(key: string): string | undefined {
  const dataCached = sessionStorage.getItem(key);

  if (dataCached === null || dataCached === 'undefined') return undefined;

  return dataCached;
}

export function addObjetDataToPermanentCache<T>(params: GetDataParams<T>): boolean {
  const dataType = typeof params.data;

  if (dataType !== 'object') {
    throw new CacheError(
      `Invalid ${dataType} param with key ${params.key} should be string`,
      errorReference,
      Persistence.PERMANENT
    );
  }

  localStorage.setItem(params.key, JSON.stringify(params.data));

  const isSaved = getObjectDataPermanentCached<T>(params.key);

  if (!isSaved) return false;

  return true;
}

export function addObjetDataToTemporalCache<T>({ key, data }: GetDataParams<T>): boolean {
  const dataType = typeof data;

  if (dataType !== 'object') {
    throw new CacheError(
      `Invalid ${dataType} param with key ${key} should be string`,
      errorReference
    );
  }

  sessionStorage.setItem(key, JSON.stringify(data));

  const isSaved = getObjectDataTemporalCached<T>(key);

  if (!isSaved) return false;

  return true;
}

export function addStringDataToPermanentCache(params: GetDataParams<string>): boolean {
  const dataType: string | object = typeof params.data;

  if (dataType !== 'string') {
    throw new CacheError(
      `Invalid ${dataType} param with key ${params.key} should be string`,
      errorReference,
      Persistence.PERMANENT
    );
  }

  localStorage.setItem(params.key, params.data);

  const isSaved = getObjectDataPermanentCached<string>(params.key);

  if (!isSaved) return false;

  return true;
}

export function addStringDataToTemporalCache(params: GetDataParams<string>): boolean {
  const dataType: string | object = typeof params.data;

  if (dataType !== 'string') {
    throw new CacheError(
      `Invalid ${dataType} param with key ${params.key} should be string`,
      errorReference
    );
  }

  sessionStorage.setItem(params.key, params.data);

  const isSaved = getStringDataTemporalCached(params.key);

  if (!isSaved) return false;

  return true;
}

export function deleteDataPermanentCached(key: string): boolean {
  const dataCached = localStorage.getItem(key);

  if (!dataCached) return false;

  localStorage.removeItem(key);

  return true;
}

export function deleteDataTemporalCached(key: string): boolean {
  const dataCached = sessionStorage.getItem(key);

  if (!dataCached) return false;

  sessionStorage.removeItem(key);

  return true;
}

export const deleteAllDataTemporalCached = (): void => sessionStorage.clear();

export const deleteAllDataPermanentCached = (): void => localStorage.clear();
