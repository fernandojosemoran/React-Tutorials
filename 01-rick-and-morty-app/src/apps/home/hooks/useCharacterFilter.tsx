import { useState } from 'react';

import type { Character } from '../types/character';
import type { GenericAction } from '../types/reducer-generics';

type UseCharacterFilterParams = {
  characterDispatch: React.ActionDispatch<[action: GenericAction<Character>]>;
};

type UseCharacterFilterReturned = {
  term: string;
  setTerm: React.Dispatch<React.SetStateAction<string>>;
  characters: Character[] | [];
  setCharacters: React.Dispatch<React.SetStateAction<Character[] | []>>;
  // eslint-disable-next-line no-unused-vars
  handlerOnTextInputChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  // eslint-disable-next-line no-unused-vars
  handlerOnComboBoxChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
};

function useCharacterFilter(props: UseCharacterFilterParams): UseCharacterFilterReturned {
  const [term, setTerm] = useState<string>('');
  const [characters, setCharacters] = useState<Character[]>([]);

  const restartAll = (value: string): void => {
    if (value.trim().toLowerCase().length !== 0) return setTerm(value);

    props.characterDispatch({ type: 'SEARCH', payload: '' });
    setCharacters([]);
    setTerm('');
    return;
  };

  const handlerOnTextInputChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    restartAll(event.target.value);
  };

  const handlerOnComboBoxChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    restartAll(event.target.textContent ?? '');
  };

  return {
    term,
    setTerm,
    handlerOnTextInputChange,
    handlerOnComboBoxChange,
    characters,
    setCharacters,
  };
}

export default useCharacterFilter;
