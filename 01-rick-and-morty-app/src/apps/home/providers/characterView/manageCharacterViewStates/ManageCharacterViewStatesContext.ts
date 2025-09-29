import React from 'react';
import type { Character } from '../../../types/character';
import type { Episode } from '../../../types/episode';

export type CharacterViewContextType = {
  setEpisodes: React.Dispatch<React.SetStateAction<Episode[] | []>>;
  setCharacter: React.Dispatch<React.SetStateAction<Character | undefined>>;
  setRecommendedCharacter: React.Dispatch<React.SetStateAction<Character[] | []>>;
  setCharacterError: React.Dispatch<React.SetStateAction<string>>;
  setEpisodeError: React.Dispatch<React.SetStateAction<string>>;
  setCharacterRecommendedError: React.Dispatch<React.SetStateAction<string>>;
  isPendingCharacter: boolean;
  isPendingEpisodes: boolean;
  // eslint-disable-next-line no-unused-vars
  startTransitionCharacter: (callback: () => void) => void;
  // eslint-disable-next-line no-unused-vars
  startTransitionEpisodes: (callback: () => void) => void;
  character: Character | undefined;
  recommendedCharacters: Character[] | [];
  episodes: Episode[] | [];
  characterError: string | null;
  episodeError: string;
  characterRecommendedError: string;
};

const characterViewContext = React.createContext<CharacterViewContextType>({
  setCharacter: () => {},
  setRecommendedCharacter: () => {},
  setEpisodes: () => {},
  setCharacterError: () => {},
  setEpisodeError: () => {},
  setCharacterRecommendedError: () => {},
  startTransitionCharacter: () => {},
  startTransitionEpisodes: () => {},
  isPendingCharacter: false,
  isPendingEpisodes: false,
  character: undefined,
  recommendedCharacters: [],
  episodes: [],
  characterError: '',
  episodeError: '',
  characterRecommendedError: '',
});

export default characterViewContext;
