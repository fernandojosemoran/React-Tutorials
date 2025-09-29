import type { User, UserState } from './auth.context';

export const userInitialState: UserState = {
  getAll: [
    {
      id: 1,
      name: 'user1',
      lastName: 'superuser',
      email: 'superuser@gmail.com',
      password: 'superuser2025',
      number: '+50454348790',
      authorized: true,
    },
  ],
  getById: undefined,
};

export type UserAction = {
  type: 'GET_ALL' | 'GET_BY_ID' | 'ADD';
  payload: number | User;
};

const authReducer = (
  state: UserState = userInitialState,
  action: UserAction
): UserState => {
  switch (action.type) {
    case 'GET_ALL':
      return { ...state, getAll: state.getAll };

    case 'GET_BY_ID':
      return {
        ...state,
        getById: state.getAll.find((usr) => usr.id === action.payload),
      };

    case 'ADD':
      if (state.getAll.length === 0) {
        return { ...state, getAll: [action.payload as User, ...state.getAll] };
      }

      return {
        ...state,
        getAll: [
          ...state.getAll,
          ...state.getAll.filter(
            (usr) => !state.getAll.some((existingUsr) => existingUsr.id === usr.id)
          ),
        ],
      };

    default:
      return state;
  }
};

export default authReducer;
