import { createContext } from 'react';

import type { Character } from '../../types/character';
import type { GenericAction, GenericInitialState } from '../../types/reducer-generics';

type ContextProperties = {
  characterDispatch: React.ActionDispatch<[action: GenericAction<Character>]>;
  charactersState: GenericInitialState<Character>;
};

const characterContext = createContext<ContextProperties>({
  characterDispatch: () => {},
  charactersState: {} as GenericInitialState<Character>,
});

export default characterContext;
