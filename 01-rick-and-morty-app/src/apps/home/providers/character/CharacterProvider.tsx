import { useReducer } from 'react';

import characterReducer, { characterInitialState } from './character-reducer';

import characterContext from './character-context';

const CharacterProvider = ({
  children,
}: {
  children: React.ReactNode;
}): React.ReactElement => {
  const [charactersState, characterDispatch] = useReducer(
    characterReducer,
    characterInitialState
  );

  return (
    <characterContext.Provider value={{ characterDispatch, charactersState }}>
      {children}
    </characterContext.Provider>
  );
};

export default CharacterProvider;
