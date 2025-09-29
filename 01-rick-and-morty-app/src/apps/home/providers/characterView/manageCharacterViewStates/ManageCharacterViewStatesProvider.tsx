import React, { useState, useTransition } from 'react';

import characterViewContext, {
  type CharacterViewContextType,
} from './ManageCharacterViewStatesContext';

import type { Character } from '../../../types/character';
import type { Episode } from '../../../types/episode';

const ManageCharacterViewStatesProvider = ({
  children,
}: {
  children: React.ReactNode;
}): React.ReactElement<CharacterViewContextType> => {
  const [isPendingCharacter, startTransitionCharacter] = useTransition();
  const [isPendingEpisodes, startTransitionEpisodes] = useTransition();
  const [character, setCharacter] = useState<Character | undefined>(undefined);
  const [recommendedCharacters, setRecommendedCharacter] = useState<Character[] | []>([]);
  const [episodes, setEpisodes] = useState<Episode[] | []>([]);

  const [characterError, setCharacterError] = useState<string>('');
  const [episodeError, setEpisodeError] = useState<string>('');
  const [characterRecommendedError, setCharacterRecommendedError] = useState<string>('');

  const state: CharacterViewContextType = {
    character,
    setCharacter,
    recommendedCharacters,
    setRecommendedCharacter,
    isPendingCharacter,
    isPendingEpisodes,
    characterError,
    setCharacterError,
    episodes,
    setEpisodes,
    startTransitionCharacter,
    startTransitionEpisodes,
    characterRecommendedError,
    setCharacterRecommendedError,
    episodeError,
    setEpisodeError,
  };

  return (
    <characterViewContext.Provider value={state}>
      {children}
    </characterViewContext.Provider>
  );
};

export default ManageCharacterViewStatesProvider;
