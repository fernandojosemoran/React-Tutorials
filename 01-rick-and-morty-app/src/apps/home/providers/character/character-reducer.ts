import { deleteAction, updateAction } from '../../helpers/initial-state-operations';

import type { Character } from '../../types/character';
import type { GenericAction, GenericInitialState } from '../../types/reducer-generics';

export const characterInitialState: GenericInitialState<Character> = {
  all: [],
  searched: [],
  getById: undefined,
  deleted: undefined,
  updated: undefined,
};

const characterReducer = (
  state: GenericInitialState<Character> = characterInitialState,
  action: GenericAction<Character>
): GenericInitialState<Character> => {
  switch (action.type) {
    case 'GET_ALL':
      return { ...state, all: action.payload };

    case 'ADD':
      return state.all.length === 0
        ? { ...state, all: action.payload }
        : {
            ...state,
            all: [
              ...state.all,
              ...action.payload.filter(
                (chr) => !state.all.some((existingChr) => existingChr.id === chr.id)
              ),
            ],
          };

    case 'DELETE':
      return {
        ...state,
        ...deleteAction<Character>({
          all: state.all,
          payload: { id: parseInt(action.payload) },
        }),
      };

    case 'SEARCH':
      return {
        ...state,
        searched: state.all.filter((chr) =>
          chr.name.trim().toLowerCase().includes(action.payload.trim().toLowerCase())
        ),
      };

    case 'UPDATE':
      return {
        ...state,
        ...updateAction<Character>({
          all: state.all,
          payload: action.payload,
        }),
      };

    case 'GET_BY_ID':
      return {
        ...state,
        getById: state.all.find((chr) => chr.id.toString() === action.payload),
      };

    default:
      return state;
  }
};

export default characterReducer;
