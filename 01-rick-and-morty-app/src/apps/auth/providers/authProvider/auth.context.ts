import { createContext } from 'react';
import type { UserAction } from './auth.reducer';

export type User = {
  id: number;
  name: string;
  lastName: string;
  email: string;
  password: string;
  number: string;
  authorized: boolean;
};

export type UserState = {
  getAll: User[];
  getById: User | undefined;
};

export type AuthContext = {
  userState: UserState;
  userDispatch: React.ActionDispatch<[action: UserAction]>;
  isAuthenticated: {
    state: boolean;
    error: string | undefined;
  };
  // eslint-disable-next-line no-unused-vars
  validateIfUserIsValid: (username: string, email: string, password: string) => void;
};

const authContext: React.Context<AuthContext> = createContext<AuthContext>({
  userState: {} as UserState,
  userDispatch: () => {},
  isAuthenticated: { state: false, error: undefined },
  validateIfUserIsValid: () => {},
});

export default authContext;
