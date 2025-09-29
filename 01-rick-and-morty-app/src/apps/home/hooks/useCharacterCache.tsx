import type { Character } from '../types/character';

import {
  addStringDataToTemporalCache,
  addObjetDataToTemporalCache,
  getObjectDataTemporalCached,
  getStringDataTemporalCached,
} from '../../shared/services/cache.service';
import CacheError from '../../shared/errors/cacheError';

type UseCharacterCacheReturn = [
  getCharactersCaching: () => void,
  // eslint-disable-next-line no-unused-vars
  addCharacterCaching: (characters: Character[], term: string) => void,
];

type UseCharacterCacheParams = {
  // eslint-disable-next-line no-unused-vars
  setTerm: (value: React.SetStateAction<string>) => void;
  // eslint-disable-next-line no-unused-vars
  setCharacters: (value: React.SetStateAction<Character[] | []>) => void;
};

const characterCacheKey: string = 'characters';
const characterTermCacheKey: string = 'characterTerm';

function useCharacterCache(props: UseCharacterCacheParams): UseCharacterCacheReturn {
  const getCharactersCaching = (): void => {
    try {
      const charactersCached =
        getObjectDataTemporalCached<Character[]>(characterCacheKey);
      const characterTermCached = getStringDataTemporalCached(characterTermCacheKey);

      if (charactersCached) props.setCharacters(charactersCached);
      if (characterTermCached) props.setTerm(characterTermCached);
    } catch (error) {
      if (!(error instanceof CacheError)) return console.error(error);

      console.error({
        name: error.name,
        cause: error.cause,
        persistence: error.persistence,
        target: error.target,
        stack: error.stack,
      });
    }
  };

  const addCharacterCaching = (characters: Character[], term: string): void => {
    addObjetDataToTemporalCache<Character[]>({
      key: characterCacheKey,
      data: characters,
    });
    addStringDataToTemporalCache({ key: characterTermCacheKey, data: term });
  };

  return [getCharactersCaching, addCharacterCaching];
}

export default useCharacterCache;
