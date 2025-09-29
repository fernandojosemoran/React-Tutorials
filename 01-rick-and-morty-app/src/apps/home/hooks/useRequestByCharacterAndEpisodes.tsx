import type { Character } from '../types/character';

import { useContext } from 'react';
import { rootRoute } from '../../../routes';
import { useNavigate } from 'react-router';

import characterViewContext from '../providers/characterView/manageCharacterViewStates/ManageCharacterViewStatesContext';
import characterContext from '../providers/character/character-context';
import EpisodeService from '../services/episode.service';
import CharacterService from '../services/character.service';
import HttpError from '../../shared/errors/httpError';

type UseRequestByCharacterAndEpisodesReturn = {
  // eslint-disable-next-line no-unused-vars
  getCharacterById: (id: number) => void;
  getRecommendedCharacters: () => void;
  getEpisodes: () => void;
};

const characterService: CharacterService = new CharacterService();
const episodeService: EpisodeService = new EpisodeService();

function useRequestByCharacterAndEpisodes(): UseRequestByCharacterAndEpisodesReturn {
  const navigate = useNavigate();
  const {
    setCharacter,
    setRecommendedCharacter,
    character,
    episodes,
    setEpisodes,
    startTransitionCharacter,
    startTransitionEpisodes,
    setCharacterError,
  } = useContext(characterViewContext);

  const { characterDispatch, charactersState } = useContext(characterContext);

  const existsCharacter = (id: number): boolean => {
    characterDispatch({ type: 'GET_BY_ID', payload: id!.toString() });

    const character: Character | undefined = charactersState.getById;

    if (character) {
      setCharacter(character);
      return true;
    }

    return false;
  };

  const getRecommendedCharacters = (): void => {
    const getName = character?.name.split(' ')[0] ?? '';

    characterDispatch({ type: 'SEARCH', payload: getName });

    if (charactersState.searched.length !== 0) {
      const ignoreCurrentCharacter: Character[] = charactersState.searched.filter(
        (chr) => chr.id !== character?.id
      );
      setRecommendedCharacter(ignoreCurrentCharacter);
      return;
    }

    (async (): Promise<void> => {
      try {
        const response: Character[] = await characterService.searchCharacters(getName);

        const ignoreCurrentCharacter: Character[] = response.filter(
          (chr) => chr.id !== character?.id
        );
        setRecommendedCharacter(ignoreCurrentCharacter);
      } catch (error) {
        const err: HttpError = error as HttpError;
        console.error(err);
      }
    })();
  };

  const getEpisodes = (): void => {
    const getAllId: string[] =
      character?.episode.map((ep) => ep.split('/').at(-1) ?? '') ?? [];

    if (getAllId?.length === 0) return;

    getAllId.forEach((idChr) => {
      if (!idChr) return;

      if (isNaN(+idChr)) return;

      if (episodes.some((ep) => ep.id === +idChr)) return;

      startTransitionEpisodes(async () => {
        try {
          const response = await episodeService.getEpisodeById(+idChr);

          setEpisodes((prev) => {
            if (!response) return prev;

            if (!prev.some((ep) => ep.id === response.id)) return [...prev, response];

            return prev;
          });
        } catch (error) {
          const err: HttpError = error as HttpError;
          console.error(err);
        }
      });
    });
  };

  const getCharacterById = (id: number): void => {
    ((): unknown => {
      if (!id || isNaN(id)) return navigate(rootRoute.path!);

      if (existsCharacter(id)) return;

      const request = async (): Promise<void> => {
        try {
          const response = await characterService.getCharacterById(+id);
          setCharacter(response ?? undefined);
        } catch (error) {
          const err: HttpError = error as HttpError;
          console.log(err);
          setCharacterError(err.message);
        }
      };

      startTransitionCharacter(request);
    })();
  };

  return { getCharacterById, getRecommendedCharacters, getEpisodes };
}

export default useRequestByCharacterAndEpisodes;
